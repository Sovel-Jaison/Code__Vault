/** Positive-integer Sum of Subsets solvers. Trace events power the visualizer. */
export function validate(numbers, target) {
  if (!Array.isArray(numbers) || numbers.length > 25 || numbers.some(n => !Number.isInteger(n) || n <= 0)) throw new Error('Use 1–25 positive integers.');
  if (!Number.isInteger(target) || target < 0) throw new Error('Target must be a non-negative integer.');
}
export function backtracking(numbers, target, { all = true, trace = true } = {}) {
  validate(numbers, target); const events = [], solutions = []; let nodes = 0, pruned = 0, backtracks = 0, maxDepth = 0;
  const suffix = [...numbers, 0]; for (let i = numbers.length - 1; i >= 0; i--) suffix[i] = suffix[i + 1] + numbers[i];
  function visit(index, sum, subset, decision = 'root') {
    nodes++; maxDepth = Math.max(maxDepth, index); const state = { index, currentSum: sum, subset: [...subset], depth: index, decision };
    if (trace) events.push({ type: 'visit', ...state });
    if (sum === target) { solutions.push([...subset]); if (trace) events.push({ type: 'solution', ...state }); return !all; }
    if (index === numbers.length || sum > target || sum + suffix[index] < target) { pruned++; if (trace) events.push({ type: 'prune', ...state, reason: sum > target ? 'sum exceeds target' : index === numbers.length ? 'leaf does not match target' : 'remaining tokens cannot reach target' }); return false; }
    if (trace) events.push({ type: 'include', ...state, value: numbers[index] });
    if (visit(index + 1, sum + numbers[index], [...subset, numbers[index]], 'include')) return true;
    if (trace) events.push({ type: 'exclude', ...state, value: numbers[index] });
    if (visit(index + 1, sum, subset, 'exclude')) return true;
    backtracks++; if (trace) events.push({ type: 'backtrack', ...state }); return false;
  }
  const start = performance.now(); visit(0, 0, []); const elapsed = performance.now() - start;
  return { solutions, events, metrics: { nodes, pruned, backtracks, maxDepth, elapsed } };
}
export function exhaustive(numbers, target) {
  validate(numbers, target); const start = performance.now(), solutions = []; const count = 2 ** numbers.length;
  for (let mask = 0; mask < count; mask++) { const s = numbers.filter((_, i) => mask & (1 << i)); if (s.reduce((a,b) => a+b, 0) === target) solutions.push(s); }
  return { solutions, metrics: { nodes: count, elapsed: performance.now() - start } };
}
export function benchmark() { return [5, 10, 15, 20].map(n => { const nums = Array.from({length:n}, (_,i) => i + 2); const target = Math.floor(nums.reduce((a,b)=>a+b,0) * .51); const r = backtracking(nums, target, { trace:false }); return { n, ...r.metrics, search: 2 ** n }; }); }
