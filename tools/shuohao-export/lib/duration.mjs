// Project-specific production limits. No provider request or model preset is implied.
const FLAGS = { 'max-segment': 'maxSegmentSeconds', 'min-cut': 'minCutSeconds', 'max-cut': 'maxCutSeconds' };

export function planLimits(args) {
  const fields = {};
  for (const [flag, key] of Object.entries(FLAGS)) {
    if (!(flag in args)) continue;
    const raw = args[flag];
    if (typeof raw !== 'string' || !raw.trim()) throw new Error('--' + flag + ' 需要正数秒值');
    fields[key] = Number(raw);
  }
  return Object.keys(fields).length ? hubLimits(fields) : undefined;
}

// H3 alignment labels carry two decimal places. Use the same grid for both manifests.
export const centis = n => Math.round(n * 100);
const onGrid = n => Number.isSafeInteger(centis(n)) &&
  Math.abs(n * 100 - centis(n)) <= Number.EPSILON * 16 * Math.max(1, Math.abs(n * 100));

function positive(n, name) {
  if (!Number.isFinite(n) || n <= 0) throw new Error(name + ' 必须是有限正数（秒）');
  if (!onGrid(n)) throw new Error(name + ' 请使用 0.01 秒精度');
  return n;
}

export function checkedLimits(p) {
  for (const key of Object.values(FLAGS)) positive(p[key], key);
  if (p.minCutSeconds > Math.min(p.maxCutSeconds, p.maxSegmentSeconds))
    throw new Error('最短切长不能超过最长切长或单段上限');
  return p;
}

export function hubLimits(raw = {}) {
  const cap = positive(raw.maxSegmentSeconds === undefined ? 15 : raw.maxSegmentSeconds, 'maxSegmentSeconds');
  return checkedLimits({
    maxSegmentSeconds: cap,
    minCutSeconds: raw.minCutSeconds === undefined ? 1 : raw.minCutSeconds,
    maxCutSeconds: raw.maxCutSeconds === undefined ? Math.max(cap, 30) : raw.maxCutSeconds,
  });
}

export function hubDuration(shot) {
  // An omitted duration has historically meant four seconds; malformed input is not a default.
  return positive(shot.duration === undefined ? 4 : shot.duration, shot.id || 'duration');
}

export const exceeds = (a, b) => a - b > Number.EPSILON * 16 * Math.max(Math.abs(a), Math.abs(b));

export function durationProblems(board, p) {
  const segments = (board.episodes ?? []).flatMap(ep => ep.segments ?? []);
  const segCap = [], cutLen = [];
  if (!segments.length) segCap.push('没有可导出的分段');
  for (const seg of segments) {
    const cuts = seg.cuts ?? [];
    let total = 0;
    if (!cuts.length) segCap.push(seg.id + ' 没有镜头');
    for (const [i, cut] of cuts.entries()) {
      const n = cut.seconds;
      if (!Number.isFinite(n) || n <= 0 || !onGrid(n) || exceeds(p.minCutSeconds, n) || exceeds(n, p.maxCutSeconds))
        cutLen.push(`${seg.id}#${i + 1} ${n} 秒（期望 ${p.minCutSeconds}–${p.maxCutSeconds}）`);
      total += n;
    }
    if (!Number.isFinite(total) || total <= 0 || exceeds(total, p.maxSegmentSeconds))
      segCap.push(`${seg.id} 共 ${total} 秒（上限 ${p.maxSegmentSeconds}）`);
  }
  return { segCap, cutLen };
}
