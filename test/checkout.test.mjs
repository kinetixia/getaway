import test from 'node:test'
import assert from 'node:assert/strict'
import { checkoutCue, checkoutPoses } from '../web/checkout.js'
test('staggered counter reactions never replace police calls or movement', () => {
  const q = Object.freeze({ role: 'clerk', health: 100, x: 0, z: 0, a: 0, does: 'stand', speed: 0 })
  const target = { x: -3, z: 2 }
  const cue = (t) => checkoutCue(q, target, t)
  assert.equal(cue(1).pose, 'scan')
  assert.equal(cue(4).pose, 'explain')
  assert.ok(cue(4).yaw <= 0.85)
  for (const does of ['call', 'down', 'run', 'cower']) assert.equal(checkoutCue({ ...q, does }, target, 2), undefined)
  const alarm = { ...q, does: 'freeze' }
  assert.equal(checkoutCue(alarm, target, 2.6, 2).pose, 'surrender')
  assert.equal(checkoutCue(alarm, target, 2.6, 2, 2).pose, 'recoil')
  assert.ok(checkoutPoses[cue(4).pose])
})
