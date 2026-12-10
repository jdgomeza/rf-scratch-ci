// Durations as written in config files: "90s", "15m", "2h", "1h30m", "1d2h". Returns milliseconds.
const UNITS = { d: 86_400_000, h: 3_600_000, m: 60_000, s: 1_000, ms: 1 };

// parse a duration such as 1h30m
export function parseDuration(text) {
  if (typeof text !== "string" || text.trim() === "") throw new TypeError("duration: expected a non-empty string");
  const s = text.trim();
  const re = /(\d+)(ms|d|h|m|s)/y;
  let total = 0;
  let m;
  while ((m = re.exec(s)) !== null) {
    total += UNITS[m[2]] * Number(m[1]);
  }
  if (re.lastIndex !== 0 && re.lastIndex !== s.length) throw new SyntaxError(`duration: cannot parse "${text}"`);
  if (total === 0 && !/^0+(ms|d|h|m|s)$/.test(s)) throw new SyntaxError(`duration: cannot parse "${text}"`);
  return total;
}

/** The shortest form: 5_400_000 -> "1h30m". */
export function formatDuration(ms) {
  if (!Number.isInteger(ms) || ms < 0) throw new RangeError("duration: expected a non-negative integer");
  if (ms === 0) return "0s";
  let rest = ms;
  let out = "";
  for (const [unit, size] of Object.entries(UNITS)) {
    const n = Math.floor(rest / size);
    if (n > 0) { out += `${n}${unit}`; rest -= n * size; }
  }
  return out;
}
