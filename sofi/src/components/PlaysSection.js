import { View, Text, Image, StyleSheet, useWindowDimensions } from 'react-native';
import Section from './Section';
import { colors, palette, serifSemiStack, serifBoldStack } from '../theme';

const plays = {
  title: 'Experiencia',
  items: [
    {
      tag: 'Teatro musical',
      name: 'La bella y la bestia',
      color: '#ffb066',
      glow: '#d4172a',
      image: require('../../assets/obra-rosa.png'),
      text:
        'Interpretacion teatral , presencia escenica, matices dramaticos y trabajo vocal en comedia musical clasica, dando vida y emocion y fantasia al relato',
    },
    {
      tag: 'Canto solista',
      name: 'The ballad of Jane Doe',
      color: '#d4ff3a',
      glow: '#2a5a00',
      image: require('../../assets/obra-microfono.png'),
      text:
        'Despliegue tecnico y expresivo sobre una pieza de altisima exigencia vocal, recorriendo agudos brillantes hasta sol6 con control dramatico y teatralidad',
    },
    {
      tag: 'Patinaje artistico',
      name: 'Hairspray',
      color: '#5eeaff',
      glow: '#5a1a8a',
      image: require('../../assets/obra-patines.png'),
      text:
        'Coreografia sobre ruedas con energia desbordante, giros, equilibrio y expresion corporal, vibrante al ritmo alegre y contagioso de los años 60',
    },
  ],
};

export default function PlaysSection() {
  const { width } = useWindowDimensions();
  const wide = width >= 760;

  return (
    <Section id="repertorio" maxWidth={730} style={{ paddingVertical: 24 }}>
      <Text style={[s.heading, { fontSize: wide ? 41 : 34 }]}>{plays.title}</Text>

      <View style={{ flexDirection: wide ? 'row' : 'column', alignItems: 'stretch', marginTop: 14, gap: 8 }}>
        {plays.items.map((p) => (
          <View key={p.name} style={[s.outer, wide && { flex: 1 }]}>
            <View style={s.inner}>
              <View style={s.tag}>
                <Text style={s.tagText}>{p.tag}</Text>
              </View>

              <Image source={p.image} style={s.image} resizeMode="contain" />

              <Text
                style={[
                  s.name,
                  {
                    color: p.color,
                    textShadow: `0 0 3px ${p.glow}, 0 0 3px ${p.glow}, 1px 1px 1px ${p.glow}`,
                  },
                ]}
              >
                {p.name}
              </Text>
              <Text style={s.text}>{p.text}</Text>
            </View>
          </View>
        ))}
      </View>
    </Section>
  );
}

const s = StyleSheet.create({
  heading: {
    fontFamily: serifSemiStack,
    color: colors.white,
    textAlign: 'center',
  },
  outer: {
    borderRadius: 24,
    padding: 22,
    paddingVertical: 19,
    backgroundColor: palette.playOuter,
    boxShadow: '0 14px 34px -12px rgba(0,0,0,0.7)',
  },
  inner: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 13,
    paddingTop: 9,
    paddingBottom: 6,
    backgroundColor: palette.playInner,
  },
  tag: {
    paddingVertical: 4,
    paddingHorizontal: 18,
    borderRadius: 14,
    backgroundColor: palette.playTag,
  },
  tagText: { fontFamily: serifSemiStack, fontSize: 12, lineHeight: 16, color: colors.white },
  image: { width: 90, height: 92, marginTop: 4 },
  name: {
    fontFamily: serifBoldStack,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 6,
    textAlign: 'center',
  },
  text: {
    fontFamily: serifSemiStack,
    fontSize: 12.3,
    lineHeight: 23,
    color: colors.white,
    marginTop: 8,
    alignSelf: 'stretch',
  },
});
