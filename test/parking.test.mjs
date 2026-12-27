import test from 'node:test'
import assert from 'node:assert/strict'
import { parkedVehicles } from '../web/index.js'
test('deterministic parking keeps reservations, door clearance and changes between seeds', () => {
  const o = {
    models: [{}, { bike: true }],
    pick: () => 0,
    slots: [
      [0, 0, 0],
      [5, 0, 0],
      [10, 0, 0],
      [10.1, 0, 0],
    ],
    doors: [{ x: 0, z: 0 }],
    reserved: [[5, 0, 1, 0]],
    density: () => 1,
  }
  const p = parkedVehicles(o)
  assert.equal(p.length, 2)
  assert.equal(p[0].model, 1)
  assert.deepEqual(p, parkedVehicles(o))
  assert.notDeepEqual(p, parkedVehicles({ ...o, seed: 4 }))
  assert.ok(!p.some((q) => q.x === 0))
})
