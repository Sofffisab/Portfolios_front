import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import Section from './Section';
import { colors, palette, serifSemiStack, serifBoldStack } from '../theme';

const vocal = {
  title: 'Extension vocal:',
  range: 'Mi3-Sol6',
  text:
    'Toca las teclas luminosas para escuchar las notas reales que abarcan mi registro vocal, desde graves calidos (Mi3), hasta sobreagudos cristalinos (Sol6)',
  // 10 teclas repartidas entre Mi3 y Sol6
  keys: [
    { note: 'Mi3', freq: 164.81 },
    { note: 'La3', freq: 220.0 },
    { note: 'Re4', freq: 293.66 },
    { note: 'Sol4', freq: 392.0 },
    { note: 'Si4', freq: 493.88 },
    { note: 'Mi5', freq: 659.26 },
    { note: 'La5', freq: 880.0 },
    { note: 'Do6', freq: 1046.5 },
    { note: 'Mi6', freq: 1318.51 },
    { note: 'Sol6', freq: 1567.98 },
  ],
};

// Notas sintetizadas con Web Audio (solo web). Cuando tengas las grabaciones
// reales, reemplazá el cuerpo de playNote por la reproducción de cada archivo.
let ctx;

function playNote(freq) {
  if (typeof window === 'undefined') return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  if (!ctx) ctx = new AC();
  if (ctx.state === 'suspended') ctx.resume();

  const now = ctx.currentTime;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.35, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
  gain.connect(ctx.destination);

  [['triangle', 1], ['sine', 2]].forEach(([type, mult]) => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = freq * mult;
    const g = ctx.createGain();
    g.gain.value = mult === 1 ? 1 : 0.25;
    osc.connect(g);
    g.connect(gain);
    osc.start(now);
    osc.stop(now + 1.5);
  });
}

export default function VocalRangeSection() {
  const { width } = useWindowDimensions();
  const wide = width >= 900;
  const [active, setActive] = useState(null);

  const press = (k) => {
    playNote(k.freq);
    setActive(k.note);
    setTimeout(() => setActive((a) => (a === k.note ? null : a)), 450);
  };

  return (
    <Section id="registro-vocal" maxWidth={810} style={{ paddingVertical: 24 }}>
      <View style={[s.panel, wide ? { paddingTop: 32, paddingBottom: 72, paddingHorizontal: 44 } : { padding: 22 }]}>
        <Text style={[s.title, { fontSize: wide ? 41 : 28 }]}>
          {vocal.title} <Text style={{ color: palette.lime }}>{vocal.range}</Text>
        </Text>
        <Text style={[s.text, { fontSize: wide ? 19.2 : 15 }]}>{vocal.text}</Text>

        <View style={[s.keys, { gap: wide ? 7 : 4, marginHorizontal: wide ? -16 : 0 }]}>
          {vocal.keys.map((k) => (
            <Pressable
              key={k.note}
              accessibilityRole="button"
              accessibilityLabel={`Nota ${k.note}`}
              onPress={() => press(k)}
              style={({ hovered }) => [
                s.key,
                { height: wide ? 160 : 120, borderRadius: wide ? 36 : 20 },
                hovered && s.keyHover,
                active === k.note && s.keyActive,
              ]}
            />
          ))}
        </View>
      </View>
    </Section>
  );
}

const s = StyleSheet.create({
  panel: {
    borderRadius: 48,
    backgroundColor: palette.panel,
    boxShadow: '0 16px 40px -14px rgba(0,0,0,0.7)',
  },
  title: { fontFamily: serifSemiStack, color: colors.white },
  text: { fontFamily: serifBoldStack, color: colors.white, lineHeight: 36, marginTop: 2 },
  keys: { flexDirection: 'row', marginTop: 14 },
  key: {
    flex: 1,
    backgroundColor: '#ffffff',
    transitionProperty: 'background-color, box-shadow, transform',
    transitionDuration: '120ms',
  },
  keyHover: { backgroundColor: '#fff6d6' },
  keyActive: {
    backgroundColor: '#ffe9a8',
    boxShadow: '0 0 26px 8px rgba(255, 226, 150, 0.85)',
    transform: 'translateY(3px)',
  },
});
