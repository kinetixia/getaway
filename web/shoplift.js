// Merchandise uses physical shelf fronts mapped by the host. A shelf is a
// segment a..b with a unit normal pointing into its aisle, in world metres.
import { kinds } from './places.js'
const goods = {
  drink: ['Drinks', 60],
  bread: ['Bread', 35],
  milk: ['Dairy', 45],
  care: ['Cosmetics', 130],
  food: ['Groceries', 85],
}
export function shelfFront(project, width, depth, kind) {
  const edge = depth / 2,
    a = project(-width / 2, edge),
    b = project(width / 2, edge)
  const front = project(0, edge + 1),
    mid = project(0, edge)
  return { a, b, nx: front[0] - mid[0], nz: front[1] - mid[1], kind }
}
function nearest(player, shelves, reach, accessible) {
  let best,
    limit = reach
  for (const shelf of shelves) {
    const { a, b, nx, nz } = shelf
    const x = player.x - a[0],
      z = player.z - a[1]
    if (x * nx + z * nz < 0) continue
    const dx = b[0] - a[0],
      dz = b[1] - a[1]
    const u = Math.max(0, Math.min(1, (x * dx + z * dz) / (dx * dx + dz * dz || 1)))
    const distance = Math.hypot(x - u * dx, z - u * dz)
    if (distance < limit && accessible(shelf, player)) {
      best = shelf
      limit = distance
    }
  }
  return best
}
// One controller per player. Progress is transient, restock uses Town's save.
/** @param {{location?: () => ({place: object, shelves: object[]} | null | undefined), canAct?: () => boolean, duration?: number, restock?: number, catalog?: Record<string,[string,number]>, accepts?: (place:any)=>boolean, accessible?: (shelf:any,player:any)=>boolean, reach?:number, drift?: number}} [options] */
export function shoplifting(
  town,
  player,
  {
    location = () => null,
    canAct = () => true,
    duration = 1.6,
    restock = 90,
    reach = 1.18,
    drift = 0.65,
    catalog = goods,
    accepts = (place) =>
      kinds[place.kind]?.group === 'shop' &&
      kinds[place.kind].goods > 0 &&
      !kinds[place.kind].heals &&
      !kinds[place.kind].buys,
    accessible = () => true,
  } = {}
) {
  if (
    ![duration, restock, reach, drift].every(Number.isFinite) ||
    duration <= 0 ||
    restock < 0 ||
    reach <= 0 ||
    drift < 0
  )
    throw RangeError('Invalid shop interaction settings')
  let active
  function offer() {
    if (player.car || player.armed || player.health <= 0 || !canAct() || town.doing(player)) return
    const room = location()
    if (!room?.place || !accepts(room.place)) return
    const place = room.place
    if (!town.openNow(place) || town.memory[place.id]?.restockAt > town.time) return
    const shelf = nearest(player, room.shelves || [], reach, accessible)
    if (!shelf) return
    const item = Object.hasOwn(catalog, shelf.kind) ? catalog[shelf.kind] : catalog.food
    if (!Array.isArray(item)) return
    const [what, value] = item
    if (typeof what !== 'string' || !what || !Number.isFinite(value) || value <= 0) return
    return { place, shelf, what, value }
  }
  function finish(status) {
    const job = active
    active = null
    if (!job) return
    const { place, what, value } = job
    if (status === 'taken') {
      town.recall(place.id).restockAt = town.time + restock
      town.loot(player, what, value, place)
      town.crime(player, { kind: 'shoplifting', level: 1, noise: 0, sight: 18 })
      const clerk = town.people.find(
        (q) =>
          q.role === 'clerk' &&
          q.place === place.id &&
          q.health > 0 &&
          !q.down &&
          q.does !== 'down' &&
          Math.hypot(q.x - player.x, q.z - player.z) <= 14 &&
          town.grid.sight(q.x, q.z, player.x, player.z) &&
          (town.observes?.(q, player.x, player.z) ?? !town.behind(player, q))
      )
      if (clerk) {
        town.tell('noticed', { person: clerk.id, who: player.id, kind: 'shoplifting' })
        town.alarm(place, player, 'button')
      }
    }
    town.tell('shoplifting', { who: player.id, place: place.id, what, status })
  }
  return {
    offer,
    start() {
      if (active) return false
      const item = offer()
      if (!item) return false
      active = { ...item, x: player.x, z: player.z, start: town.time }
      return true
    },
    get active() {
      return !!active
    },
    get progress() {
      return active ? Math.min(1, (town.time - active.start) / duration) : 0
    },
    update() {
      if (!active) return
      const item = offer()
      if (
        !item ||
        (active.shelf !== item.shelf && (active.shelf.id == null || active.shelf.id !== item.shelf.id)) ||
        active.what !== item.what ||
        active.value !== item.value ||
        active.place.id !== item.place.id ||
        Math.hypot(player.x - active.x, player.z - active.z) > drift
      )
        finish('cancelled')
      else if (this.progress >= 1) finish('taken')
    },
    cancel() {
      finish('cancelled')
    },
  }
}
