'use client'

import { motion } from 'framer-motion'

// Barbell dimensions — matches mobile app exactly
const OVERHANG = 6
const ROW_H = 52
const SHAFT_H = 3
const OUTER_PLATE_W = 14
const INNER_PLATE_W = 10
const PLATE_GAP = 2
const SHAFT_CENTER_W = 165
const PLATES_GROUP_W = OUTER_PLATE_W + PLATE_GAP + INNER_PLATE_W
const TOTAL_W = OVERHANG * 2 + PLATES_GROUP_W * 2 + SHAFT_CENTER_W

// Animation timing (ms) — mirrors mobile BarbellLogo.tsx
const EASE = [0.25, 0.8, 0.25, 1] as const

const T_LEFT_PLATES = 200
const T_TILT = 450
const TILT_DUR = 280
const TILT_HOLD = 160
const STABILIZE_DUR = 260
const T_RIGHT_PLATES = T_TILT + TILT_DUR // 730ms
const ROCK_ANGLE = 3.5
const ROCK_1_DUR = 170
const ROCK_2_DUR = 149
const ROCK_3_DUR = 110
const ROCK_SETTLE_DUR = 200

const ROTATION_TOTAL = TILT_DUR + TILT_HOLD + STABILIZE_DUR + ROCK_1_DUR + ROCK_2_DUR + ROCK_3_DUR + ROCK_SETTLE_DUR

const T_TEXT = T_TILT + ROTATION_TOTAL + 20

// Normalise a cumulative ms offset to a 0–1 keyframe time
const t = (ms: number) => ms / ROTATION_TOTAL

const ROTATION_TIMES = [
  0,
  t(TILT_DUR),
  t(TILT_DUR + TILT_HOLD),
  t(TILT_DUR + TILT_HOLD + STABILIZE_DUR),
  t(TILT_DUR + TILT_HOLD + STABILIZE_DUR + ROCK_1_DUR),
  t(TILT_DUR + TILT_HOLD + STABILIZE_DUR + ROCK_1_DUR + ROCK_2_DUR),
  t(TILT_DUR + TILT_HOLD + STABILIZE_DUR + ROCK_1_DUR + ROCK_2_DUR + ROCK_3_DUR),
  1,
]

export function BarbellLogo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      {/* Rotating barbell group */}
      <motion.div
        style={{
          position: 'relative',
          width: TOTAL_W,
          height: ROW_H,
          transformOrigin: 'center center',
        }}
        animate={{
          rotate: [0, -7, -7, 0, ROCK_ANGLE, -ROCK_ANGLE * 0.6, ROCK_ANGLE * 0.25, 0],
        }}
        transition={{
          delay: T_TILT / 1000,
          duration: ROTATION_TOTAL / 1000,
          times: ROTATION_TIMES,
          ease: 'linear',
        }}
      >
        {/* Shaft — drops in from above */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: EASE }}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: (ROW_H - SHAFT_H) / 2,
            height: SHAFT_H,
            backgroundColor: '#454dcc',
            boxShadow: '0 0 10px 3px rgba(69, 77, 204, 0.9)',
          }}
        />

        {/* Left plates — slide in from left */}
        <motion.div
          initial={{ x: -200 }}
          animate={{ x: 0 }}
          transition={{ delay: T_LEFT_PLATES / 1000, duration: 0.25, ease: EASE }}
          style={{
            position: 'absolute',
            left: OVERHANG,
            top: 0,
            bottom: 0,
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: PLATE_GAP,
          }}
        >
          <div style={{ width: OUTER_PLATE_W, height: 52, backgroundColor: '#9898B4', borderRadius: 2 }} />
          <div style={{ width: INNER_PLATE_W, height: 40, backgroundColor: '#7878A0', borderRadius: 2 }} />
        </motion.div>

        {/* Right plates — slide in from right */}
        <motion.div
          initial={{ x: 200 }}
          animate={{ x: 0 }}
          transition={{ delay: T_RIGHT_PLATES / 1000, duration: 0.25, ease: EASE }}
          style={{
            position: 'absolute',
            right: OVERHANG,
            top: 0,
            bottom: 0,
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: PLATE_GAP,
          }}
        >
          <div style={{ width: INNER_PLATE_W, height: 40, backgroundColor: '#7878A0', borderRadius: 2 }} />
          <div style={{ width: OUTER_PLATE_W, height: 52, backgroundColor: '#9898B4', borderRadius: 2 }} />
        </motion.div>
      </motion.div>

      {/* IBB LOG label — fades in after barbell settles */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: T_TEXT / 1000, duration: 0.2, ease: EASE }}
        style={{
          fontSize: 24,
          fontWeight: 600,
          letterSpacing: 6,
          color: '#454dcc',
          textShadow: '0 0 8px #454dcc',
          margin: 0,
        }}
      >
        IBB LOG
      </motion.p>
    </div>
  )
}
