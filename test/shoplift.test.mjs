import test from 'node:test'
import assert from 'node:assert/strict'
import { Town, shoplifting, shelfFront } from '../web/index.js'
import { addPerson } from '../web/people.js'
import { grid, places } from './town.mjs'
function setup() {
  const town = new Town({ grid, places, seed: 3, hour: 12, set: { crowd: 0 } })
  const player = town.addPlayer({ x: 15, z: 9.5 })
  const place = town.byId.get('market')
  const shelves = [shelfFront((x, z) => [x + 15, 8.5 + z], 3, 0.4, 'drink')]
  const action = shoplifting(town, player, { location: () => ({ place, shelves }) })
  const events = []
  town.on('*', (e) => events.push(e.name))
  return { town, player, action, events }
}
test('theft requires staying on the aisle side, can be interrupted and has a restock cooldown', () => {
  const { town, player, action, events } = setup()
  player.z = 8.4
  assert.equal(action.start(), false)
  player.z = 9.5
  assert.ok(action.start())
  player.x++
  action.update()
  assert.equal(action.active, false)
  assert.equal(player.loot.length, 0)
  assert.ok(action.start())
  town.time += 2
  action.update()
  action.update()
  assert.equal(player.loot.length, 1)
  assert.equal(player.loot[0].from, 'market')
  assert.equal(action.start(), false)
  assert.equal(events.filter((n) => n === 'crime').length, 1)
  assert.equal(town.cases.length, 0)
  town.time += 91
  assert.ok(action.start())
  player.armed = true
  action.update()
  assert.equal(action.active, false)
})
test('an unseen theft does not cause a clerk report and a visible one triggers a single alarm', () => {
  for (const sees of [false, true]) {
    const { town, action, events } = setup()
    addPerson(town, { x: 14, z: 9.5, role: 'clerk', place: 'market', does: 'stand' })
    town.observes = () => sees
    assert.ok(action.start())
    town.time += 2
    action.update()
    action.update()
    assert.equal(events.filter((k) => k === 'alarm').length, Number(sees))
    assert.equal(events.filter((k) => k === 'noticed').length, Number(sees))
  }
})
test('rotated shelf accepts new object snapshots by id, respects obstacles and validates prices', () => {
  const { town, player } = setup()
  const place = town.byId.get('market')
  const catalog = { tools: ['Tools', 27] }
  let clear = false
  const options = {
    catalog,
    accessible: () => clear,
    location: () => ({ place, shelves: [{ ...shelfFront((x, z) => [14 + z, 9.5 - x], 3, 0.6, 'tools'), id: 0 }] }),
  }
  const job = shoplifting(town, player, options)
  assert.equal(job.start(), false)
  clear = true
  assert.equal(job.start(), true)
  town.time += 2
  job.update()
  assert.equal(player.loot[0].what, 'Tools')
  assert.equal(player.loot[0].value, 27)
  town.time += 95
  catalog.tools[1] = -5
  assert.equal(job.start(), false)
  assert.throws(() => shoplifting(town, player, { duration: 0 }), RangeError)
})
