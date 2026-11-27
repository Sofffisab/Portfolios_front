import { View, Text, Image, StyleSheet, useWindowDimensions } from 'react-native';
import Section from './Section';
import { palette, serifBoldStack } from '../theme';

// size = tamaño del título; los títulos largos van más chicos, como en el diseño
const disciplines = [
  { title: 'Teatro', color: '#2bf01f', size: 26, image: require('../../assets/disc-teatro.png') },
  { title: 'Comedia musical', color: '#3b2fd6', size: 18, image: require('../../assets/disc-comedia-musical.png') },
  { title: 'Canto', color: '#f21a12', size: 27, image: require('../../assets/disc-canto.png') },
  { title: 'Patinaje artistico', color: '#2de6c0', size: 17, image: require('../../assets/disc-patinaje.png') },
  { title: 'Dibujo', color: '#e4f21c', size: 26, image: require('../../assets/disc-dibujo.png') },
  { title: 'Escritura de relatos y cuentos', color: '#ff9a1f', size: 15, left: true, image: require('../../assets/disc-relatos.png') },
  { title: 'Escritura de poesia', color: '#b43cff', size: 19, image: require('../../assets/disc-poesia.png') },
  { title: 'Programacion', color: '#ff1f8e', size: 26, image: require('../../assets/disc-programacion.png') },
];

export default function DisciplinesSection() {
  const { width } = useWindowDimensions();
  const cols = width >= 900 ? 4 : 2;

  return (
    <Section id="disciplinas-foco" maxWidth={890} style={{ paddingVertical: 24 }}>
      <View style={s.grid}>
        {disciplines.map((d) => (
          <View key={d.title} style={[s.cell, { width: `${100 / cols}%` }]}>
            <View style={s.card}>
              <View style={s.circle}>
                <Image source={d.image} style={s.image} resizeMode="contain" />
                <Text
                  style={[
                    s.title,
                    { color: d.color, fontSize: cols === 4 ? d.size : Math.round(d.size * 0.72), lineHeight: (cols === 4 ? d.size : Math.round(d.size * 0.72)) * 1.2 },
                    d.left && s.titleLeft,
                  ]}
                >
                  {d.title}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </Section>
  );
}

const s = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4 },
  cell: { paddingHorizontal: 4, paddingVertical: 10 },
  card: {
    height: 181,
    borderRadius: 28,
    padding: 8,
    paddingHorizontal: 11,
    backgroundColor: palette.discCard,
    boxShadow: '0 10px 28px -10px rgba(0,0,0,0.6)',
  },
  circle: {
    flex: 1,
    borderRadius: 72,
    overflow: 'hidden',
    backgroundColor: palette.discCircle,
  },
  image: { position: 'absolute', left: 24, right: 24, top: 38, bottom: 16, width: undefined, height: undefined },
  title: {
    position: 'absolute',
    top: 6,
    left: 0,
    right: 0,
    fontFamily: serifBoldStack,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.85)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  titleLeft: { left: 32, right: 28, top: 28, textAlign: 'left' },
});
