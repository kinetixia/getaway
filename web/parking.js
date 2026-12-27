// Slot-stable choices: adding a new block does not reroll another district.
export function parkedVehicles({
  slots,
  models,
  pick,
  seed = 1,
  doors = [],
  reserved = [],
  density = (x, z) => (Math.hypot(x, z) < 270 ? 0.76 : 0.55),
  bikeChance = 0.095,
  clearance = 3.1,
}) {
  const bikes = models.flatMap((m, i) => (m.bike ? [i] : []))
  const result = [],
    occupied = new Map()
  function place([x, z, a, own], fixed = false) {
    if (![x, z, a].every(Number.isFinite) || doors.some((p) => Math.hypot(p.x - x, p.z - z) < clearance)) return
    const ix = Math.floor(x / 5),
      iz = Math.floor(z / 5)
    let state = (seed ^ Math.imul(Math.round(x * 10), 73856093) ^ Math.imul(Math.round(z * 10), 19349663)) >>> 0
    const random = () => {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0
      return state / 4294967296
    }
    if (!fixed && random() >= density(x, z)) return
    const model = fixed
      ? bikes[own]
      : bikes.length && random() < bikeChance
        ? bikes[Math.floor(random() * bikes.length)]
        : pick(random())
    if (!models[model]) return
    const radius = models[model].bike ? 0.52 : 1.04
    for (let i = ix - 1; i <= ix + 1; i++)
      for (let j = iz - 1; j <= iz + 1; j++)
        for (const p of occupied.get(i + ',' + j) || []) if (Math.hypot(x - p.x, z - p.z) < radius + p.radius) return
    const key = ix + ',' + iz
    if (!occupied.has(key)) occupied.set(key, [])
    occupied.get(key).push({ x, z, radius })
    result.push({ x, z, model, heading: a + (random() < 0.5 ? Math.PI : 0), paint: random() })
  }
  for (const s of reserved) place(s, true)
  for (const s of slots) place(s)
  return result
}
