import { View, StyleSheet, useWindowDimensions } from 'react-native';
import SparkCanvas from './SparkCanvas';

/* Capas: 0 fondo · 1 haces · 2 techo/piso · 3 lámparas · 4 focos de esquina · 5 destellos · 6 viñeta · 10 contenido */

const fixedFill = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none' };

// Cada haz nace en su lámpara: 28vw, 46vw, 60vw y 73vw
const BEAMS = [
  { left: '8vw',  opacity: 0.55, dur: '9s',  from: 'rotate(-16deg) scaleX(0.95)', to: 'rotate(14deg) scaleX(1.1)' },
  { left: '26vw', opacity: 0.38, dur: '12s', from: 'rotate(14deg)',                    to: 'rotate(-18deg) scaleX(1.08)' },
  { left: '40vw', opacity: 0.28, dur: '14s', from: 'rotate(-12deg) scaleX(1.05)', to: 'rotate(20deg) scaleX(0.92)' },
  { left: '53vw', opacity: 0.55, dur: '10s', from: 'rotate(18deg) scaleX(1.05)',  to: 'rotate(-14deg) scaleX(0.95)' },
];
// animationKeyframes solo se compila dentro de StyleSheet.create (no en estilos inline)
const beamStyles = StyleSheet.create(
  Object.fromEntries(
    BEAMS.map((b, i) => [
      `beam${i}`,
      {
        left: b.left,
        opacity: b.opacity,
        animationKeyframes: { '0%': { transform: b.from }, '100%': { transform: b.to } },
        animationDuration: b.dur,
        animationTimingFunction: 'ease-in-out',
        animationIterationCount: 'infinite',
        animationDirection: 'alternate',
      },
    ])
  )
);
const LAMPS = ['28vw', '46vw', '60vw', '73vw'];

export default function StageBackground() {
  const { width } = useWindowDimensions();
  const small = width <= 700;

  return (
    <>
      {/* ===== FONDO BASE ===== */}
      <View aria-hidden style={[fixedFill, s.stageBg]} />

      {/* ===== REFLECTORES CÁLIDOS (se mueven) ===== */}
      <View aria-hidden style={[fixedFill, s.lightRig]}>
        {BEAMS.map((b, i) => (
          <View key={i} style={[s.beam, beamStyles[`beam${i}`]]}>
            {/* Núcleo más brillante */}
            <View style={s.beamCore} />
          </View>
        ))}
      </View>

      <View aria-hidden style={s.ceiling} />

      {/* ===== LÁMPARAS DEL TECHO ===== */}
      {LAMPS.map((left) => (
        <View key={left} aria-hidden style={[s.lamp, { left }, small && { transform: 'scale(0.75)' }]}>
          <View style={s.lampBulb} />
        </View>
      ))}

      {/* ===== ESCENARIO ===== */}
      <View aria-hidden style={s.stageFloor}>
        {/* Reflejos dorados de los haces en el piso */}
        <View style={s.floorGlow} />
      </View>

      {/* ===== FOCOS DE LAS ESQUINAS ===== */}
      <Par side="l" small={small} />
      <Par side="r" small={small} />

      {/* ===== DESTELLOS FLOTANTES ===== */}
      <SparkCanvas />

      {/* ===== VIÑETA ===== */}
      <View aria-hidden style={[fixedFill, s.vignette]} />
    </>
  );
}

function Par({ side, small }) {
  const left = side === 'l';
  return (
    <View
      aria-hidden
      style={[
        s.par,
        left ? { left: '1.5vw' } : { right: '1.5vw' },
        { transform: `rotate(${left ? -32 : 32}deg)${small ? ' scale(0.7)' : ''}` },
      ]}
    >
      {/* Lente brillante */}
      <View style={s.parLens} />
      {/* Halo */}
      <View style={[s.parHalo, !left && { animationDelay: '-2s' }]} />
    </View>
  );
}

const s = StyleSheet.create({
  stageBg: {
    zIndex: 0,
    backgroundImage: [
      'radial-gradient(ellipse 42% 75% at 50% 42%, rgba(120, 80, 105, 0.42) 0%, transparent 72%)',
      'radial-gradient(ellipse 30% 50% at 30% 20%, rgba(140, 95, 80, 0.22) 0%, transparent 70%)',
      'linear-gradient(180deg, #0c0716 0%, #150b20 60%, #08040d 100%)',
    ].join(', '),
  },

  lightRig: { zIndex: 1, overflow: 'hidden' },
  beam: {
    position: 'absolute',
    top: '-6%',
    width: '40vw',
    minWidth: 280,
    height: '125vh',
    transformOrigin: '50% 0%',
    mixBlendMode: 'screen',
    filter: 'blur(16px)',
    clipPath: 'polygon(45% 0%, 55% 0%, 100% 100%, 0% 100%)',
    backgroundImage:
      'linear-gradient(180deg, rgba(255, 226, 184, 0.75) 0%, rgba(255, 210, 160, 0.22) 55%, transparent 88%)',
    willChange: 'transform',
  },
  beamCore: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    clipPath: 'polygon(47% 0%, 53% 0%, 66% 100%, 34% 100%)',
    backgroundImage: 'linear-gradient(180deg, rgba(255, 255, 255, 0.5) 0%, transparent 65%)',
  },

  ceiling: {
    position: 'fixed',
    top: 0, left: 0, right: 0,
    height: '12vh',
    zIndex: 2,
    pointerEvents: 'none',
    backgroundImage: 'linear-gradient(180deg, rgba(0, 0, 0, 0.7), transparent)',
  },

  lamp: {
    position: 'fixed',
    top: -8,
    width: 52,
    height: 24,
    marginLeft: -26,
    zIndex: 3,
    pointerEvents: 'none',
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
    backgroundImage: 'linear-gradient(180deg, #2b2234, #0f0b18)',
    boxShadow: '0 0 36px 12px rgba(255, 220, 170, 0.55), 0 8px 24px 2px rgba(255, 200, 140, 0.45)',
  },
  lampBulb: {
    position: 'absolute',
    left: '50%',
    bottom: -4,
    width: 26,
    height: 11,
    marginLeft: -13,
    borderRadius: '50%',
    backgroundColor: '#fff8e8',
    boxShadow: '0 0 16px 7px rgba(255, 226, 184, 0.9)',
  },

  stageFloor: {
    position: 'fixed',
    left: 0, right: 0, bottom: 0,
    height: '15vh',
    zIndex: 2,
    pointerEvents: 'none',
    backgroundImage: [
      'radial-gradient(ellipse 55% 45% at 50% 0%, rgba(255, 210, 170, 0.24), transparent 70%)',
      'linear-gradient(180deg, rgba(255, 200, 150, 0.14) 0%, rgba(60, 28, 62, 0.95) 22%, #09050f 100%)',
    ].join(', '),
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 214, 160, 0.55)',
    boxShadow: '0 -8px 40px rgba(255, 190, 120, 0.18)',
  },
  floorGlow: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    mixBlendMode: 'screen',
    backgroundImage: [
      'radial-gradient(ellipse 12% 55% at 28% 30%, rgba(255, 215, 165, 0.45), transparent 70%)',
      'radial-gradient(ellipse 12% 55% at 46% 38%, rgba(255, 205, 150, 0.32), transparent 70%)',
      'radial-gradient(ellipse 12% 55% at 62% 34%, rgba(255, 205, 150, 0.26), transparent 70%)',
      'radial-gradient(ellipse 12% 55% at 73% 30%, rgba(255, 215, 165, 0.45), transparent 70%)',
    ].join(', '),
    animationKeyframes: { from: { opacity: 0.5 }, to: { opacity: 1 } },
    animationDuration: '6s',
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 'infinite',
    animationDirection: 'alternate',
  },

  par: {
    position: 'fixed',
    bottom: '4vh',
    width: 62,
    height: 50,
    zIndex: 4,
    pointerEvents: 'none',
    borderRadius: 12,
    backgroundImage: 'linear-gradient(160deg, #3a3144, #0d0a14)',
    boxShadow: '0 0 0 2px #1a1522',
  },
  parLens: {
    position: 'absolute',
    top: 6, left: 8,
    width: 36, height: 36,
    borderRadius: '50%',
    backgroundImage: 'radial-gradient(circle, #fff 0%, #ffe9c4 45%, rgba(255, 200, 140, 0) 100%)',
  },
  parHalo: {
    position: 'absolute',
    top: -40, left: -40,
    width: 140, height: 140,
    borderRadius: '50%',
    backgroundImage:
      'radial-gradient(circle, rgba(255, 226, 184, 0.7) 0%, rgba(255, 200, 140, 0.25) 35%, transparent 70%)',
    animationKeyframes: { from: { opacity: 0.55 }, to: { opacity: 1 } },
    animationDuration: '4s',
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 'infinite',
    animationDirection: 'alternate',
  },

  vignette: {
    zIndex: 6,
    backgroundImage: 'radial-gradient(ellipse 85% 80% at 50% 50%, transparent 55%, rgba(0, 0, 0, 0.55) 100%)',
  },
});
