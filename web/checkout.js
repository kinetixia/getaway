// Inputs are people in the SAME room. This only directs animation, never crime reports.
export const checkoutPoses = {
  scan: {
    RightUpperArm: [1, -0.12],
    RightLowerArm: [0.54],
    LeftUpperArm: [0.73, 0.13],
    LeftLowerArm: [0.8],
    UpperTorso: [-0.14],
    Head: [-0.28],
  },
  explain: {
    RightUpperArm: [0.82, 0.29],
    RightLowerArm: [1],
    LeftUpperArm: [0.45, -0.48],
    LeftLowerArm: [0.73],
    UpperTorso: [0.05],
    Head: [0.05, 0.08],
  },
  wait: { RightUpperArm: [0.14, 0.06], RightLowerArm: [1.32], LeftLowerArm: [0.19], Head: [-0.12] },
  annoyed: { LeftUpperArm: [0.87, -0.28], LeftLowerArm: [2.28], Head: [-0.16, 0.08], UpperTorso: [-0.06] },
  recoil: {
    LeftUpperArm: [0.85, -0.28],
    RightUpperArm: [0.85, 0.28],
    LeftLowerArm: [1.35],
    RightLowerArm: [1.35],
    UpperTorso: [0.12],
  },
  surrender: { LeftUpperArm: [2.63, -0.32], RightUpperArm: [2.63, 0.32], LeftLowerArm: [0.39], RightLowerArm: [0.39] },
}
export function checkoutCue(q, target, time, start = 0, index = 0) {
  if (!target || q.health <= 0 || q.speed > 0.18 || !['stand', 'idle', 'freeze'].includes(q.does)) return
  const dx = target.x - q.x,
    dz = target.z - q.z
  const theta = Math.atan2(-dx, -dz) - q.a
  const yaw = Math.atan2(Math.sin(theta), Math.cos(theta))
  const clerk = q.role === 'clerk'
  const alarm = q.does === 'freeze'
  const t = Math.max(0, time - start - index * 0.24)
  const beat = t % 9
  const pose = alarm
    ? t < 0.45
      ? 'recoil'
      : clerk || index % 2
        ? 'surrender'
        : 'recoil'
    : clerk
      ? beat < 3.2
        ? 'scan'
        : beat < 6
          ? 'explain'
          : 'wait'
      : beat > 5.2 && beat < 7.1
        ? 'annoyed'
        : 'wait'
  return {
    pose,
    yaw: Math.max(-0.85, Math.min(0.85, yaw)) * (pose === 'scan' ? 0.22 : 1),
    nod: pose === 'explain' ? 0.075 * Math.sin(t * 8) : 0,
  }
}
export function lookAtCounter(head, state, cue, dt) {
  const k = 1 - Math.exp(-7 * dt)
  state.yaw = (state.yaw || 0) * (1 - k) + (cue?.yaw || 0) * k
  head.rotateY(state.yaw)
  head.rotateX(cue?.nod || 0)
}
