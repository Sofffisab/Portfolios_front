import { View, Text, Image, StyleSheet, useWindowDimensions } from 'react-native';
import Section from './Section';
import { palette, serifSemiStack } from '../theme';

const disciplines = [
  { title: 'Teatro', color: '#39ff14', image: require('../../assets/disc-teatro.png') },
  { title: 'Comedia musical', color: '#3b2fd6', image: require('../../assets/disc-comedia-musical.png') },
  { title: 'Canto', color: '#c40000', image: require('../../assets/disc-canto.png') },
  { title: 'Patinaje artistico', color: '#2de6c0', image: require('../../assets/disc-patinaje.png') },
  { title: 'Dibujo', color: '#c6e03a', image: require('../../assets/disc-dibujo.png') },
  { title: 'Escritura de relatos y cuentos', color: '#ff9a1f', image: require('../../assets/disc-relatos.png') },
  { title: 'Escritura de poesia', color: '#c9a0ff', image: require('../../assets/disc-poesia.png') },
  { title: 'Programacion', color: '#ff2a9d', image: require('../../assets/disc-programacion.png') },
];

export default function DisciplinesSection() {
  const { width } = useWindowDimensions();
  const cols = width >= 900 ? 4 : 2;

  return (
    <Section id="disciplinas-foco" style={{ paddingVertical: 24 }}>
      <View style={s.grid}>
        {disciplines.map((d) => (
          <View key={d.title} style={[s.cell, { width: `${100 / cols}%` }]}>
            <View style={s.card}>
              <Text
                style={[s.title, { color: d.color }]}
                numberOfLines={2}
              >
                {d.title}
              </Text>
              <View style={s.circle}>
                <Image source={d.image} style={s.image} resizeMode="contain" />
              </View>
            </View>
          </View>
        ))}
      </View>
    </Section>
  );
}

const s = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -8 },
  cell: { padding: 8 },
  card: {
    height: 210,
    borderRadius: 28,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 14,
    alignItems: 'center',
    backgroundImage: `linear-gradient(160deg, #66288f 0%, ${palette.card} 55%, #4d1c73 100%)`,
    boxShadow: '0 10px 28px -10px rgba(0,0,0,0.6)',
  },
  title: {
    fontFamily: serifSemiStack,
    fontSize: 17,
    lineHeight: 22,
    height: 44,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.9)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  circle: {
    flex: 1,
    width: '100%',
    borderRadius: 999,
    overflow: 'hidden',
    backgroundColor: palette.cardDark,
    padding: 6,
  },
  image: { width: '100%', height: '100%' },
});
