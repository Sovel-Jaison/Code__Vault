import test from 'node:test'; import assert from 'node:assert/strict'; import { backtracking, exhaustive } from '../src/algorithms/sumOfSubsets.js';
const norm = r => r.solutions.map(x => x.join(',')).sort();
test('finds a known subset', () => assert.deepEqual(norm(backtracking([4,7,11,15,18],30)), ['4,11,15']));
test('handles no solution', () => assert.deepEqual(norm(backtracking([4,7],3)), []));
test('handles target zero', () => assert.deepEqual(norm(backtracking([3,4],0)), ['']));
test('agrees with exhaustive search', () => { const a=[2,3,5,7,11]; assert.deepEqual(norm(backtracking(a,12)), norm(exhaustive(a,12))); });
