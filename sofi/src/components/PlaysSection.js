import { View, Text, Image, Pressable, Linking, StyleSheet, useWindowDimensions } from 'react-native';
import Section from './Section';
import { colors, palette, serifRegularStack, serifSemiStack } from '../theme';

const plays = {
  title: 'Obras de teatro',
  items: [
    {
      tag: 'Teatro musical',
      name: 'La bella y la bestia',
      color: '#ffb14a',
      image: require('../../assets/obra-rosa.png'),
      text:
        'Interpretacion teatral , presencia escenica, matices dramaticos y trabajo vocal en comedia musical clasica, donde vida y emocion y fantasia al relato',
      url: '',
    },
    {
      tag: 'Canto solista',
      name: 'The ballad of Jane Doe',
      color: '#f6f23a',
      image: require('../../assets/obra-microfono.png'),
      text:
        'Despliegue tecnico y expresivo sobre una pieza de altisima exigencia vocal, recorriendo agudos brillantes hasta sol6 con control dramatico y teatralidad',
      url: '',
    },
    {
      tag: 'Patinaje artistico',
      name: 'Hairspray',
      color: '#35e0ff',
      image: require('../../assets/obra-patines.png'),
      text:
        'Coreografia sobre ruedas con energia desbordante , giros, equilibrio y expresion corporal, vibrante al ritmo alegre y contagioso de los años 60',
      url: '',
    },
  ],
  buttonLabel: 'Ver escena completa',
};

export default function PlaysSection() {
  const { width } = useWindowDimensions();
  const wide = width >= 900;

  return (
    <Section id="repertorio" style={{ paddingVertical: 40 }}>
      <Text style={[s.heading, { fontSize: wide ? 48 : 36 }]}>{plays.title}</Text>

      <View style={{ flexDirection: wide ? 'row' : 'column', alignItems: 'stretch', marginTop: 28, gap: 22 }}>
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
                  { color: p.color },
                ]}
              >
                {p.name}
              </Text>
              <Text style={s.text}>{p.text}</Text>

              <Pressable
                onPress={() => p.url && Linking.openURL(p.url)}
                style={({ hovered }) => [s.button, hovered && s.buttonHover]}
              >
                <Text style={s.buttonText}>{plays.buttonLabel}</Text>
                <Text style={s.arrow}>→</Text>
              </Pressable>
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
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  outer: {
    borderRadius: 30,
    padding: 14,
    backgroundColor: palette.playOuter,
    boxShadow: '0 14px 34px -12px rgba(0,0,0,0.7)',
  },
  inner: {
    flex: 1,
    alignItems: 'center',
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 16,
    backgroundColor: palette.playInner,
  },
  tag: {
    position: 'absolute',
    top: -14,
    paddingVertical: 6,
    paddingHorizontal: 22,
    borderRadius: 20,
    backgroundColor: '#7d2aa6',
  },
  tagText: { fontFamily: serifRegularStack, fontSize: 13, color: colors.white },
  image: { width: 100, height: 100, marginTop: 8 },
  name: {
    fontFamily: serifSemiStack,
    fontSize: 16,
    marginTop: 6,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  text: {
    flex: 1,
    fontFamily: serifSemiStack,
    fontSize: 13,
    lineHeight: 21,
    color: colors.white,
    marginTop: 10,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 8,
    marginTop: 14,
    paddingVertical: 5,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    backgroundColor: '#5c1f8a',
    transitionProperty: 'background-color',
    transitionDuration: '150ms',
  },
  buttonHover: { backgroundColor: '#7a2cb0' },
  buttonText: { fontFamily: serifSemiStack, fontSize: 11, color: colors.white },
  arrow: { fontSize: 20, lineHeight: 22, color: colors.white },
});
