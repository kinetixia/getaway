import { test } from 'node:test'
import assert from 'node:assert/strict'
import { CrowdBudget } from '../web/index.js'
test('budget limits only the visible rigs and retains nearby actors', () => {
  const frame = {level: 3}, b = new CrowdBudget({frame})
  b.begin(true)
  assert.equal(b.visible(80,-1),false)
  assert.equal(b.visible(5,-1),true)
  assert.equal(b.detail(33),false)
  assert.equal(b.detail(33,true),true)
  assert.equal(b.detail(10),true)
  assert.equal(b.detail(12),false)
  frame.level = 1
  b.begin()
  assert.equal(b.limit,5)
  assert.equal(b.used,0)
})
