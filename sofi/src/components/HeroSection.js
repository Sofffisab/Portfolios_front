import { View, Text, Image, StyleSheet, useWindowDimensions } from 'react-native';
import Section from './Section';
import { colors, serifRegularStack, serifSemiStack, sansMediumStack } from '../theme';

const hero = {
  name: 'Sofia',
  title: 'Portfolio artistico',
  question: '¿Que quiero transmitir?',
  text:
    'que me contraten, que soy una actriz multidisciplina centrada en comedia musical, que soy muy buena en todo lo que hago y tengo una gran variedad de talentos',
  photo: require('../../assets/sofia.png'),
  stats: [
    { icon: '⛸️', n: '12', suffix: '+', label: 'AÑOS DE PATINAJE ARTISTICO', color: '#ff2d8a' },
    { icon: '🎭', n: '9', suffix: '+', label: 'AÑOS DE TEATRO Y ESCENA', color: '#c026d3' },
    { icon: '♫', n: '3', suffix: '+ OCT', label: 'RANGO VOCAL (MI3 A SOL6)', color: '#22d3ee' },
  ],
};

export default function HeroSection() {
  const { width } = useWindowDimensions();
  const wide = width >= 900;

  return (
    <Section id="inicio" style={{ paddingTop: wide ? 40 : 24, paddingBottom: 48 }}>
      <View style={{ flexDirection: wide ? 'row' : 'column-reverse', alignItems: wide ? 'center' : 'stretch' }}>
        <View style={{ flex: wide ? 1.6 : undefined, paddingRight: wide ? 28 : 0, paddingTop: wide ? 0 : 20 }}>
          <Text style={s.name}>{hero.name}</Text>
          <Text style={[s.title, { fontSize: wide ? 38 : 30 }]}>{hero.title}</Text>
          <Text style={[s.question, { fontSize: wide ? 28 : 24 }]}>{hero.question}</Text>
          <Text style={[s.text, { fontSize: wide ? 21 : 18, lineHeight: wide ? 40 : 34 }]}>{hero.text}</Text>

          <View style={s.stats}>
            {hero.stats.map((st) => (
              <View key={st.label} style={s.stat}>
                <View style={[s.statIcon, { borderColor: st.color, backgroundColor: st.color + '26' }]}>
                  <Text style={{ fontSize: 16, color: st.color }}>{st.icon}</Text>
                </View>
                <View>
                  <Text style={s.statNumber}>
                    {st.n}
                    <Text style={{ color: st.color }}>{st.suffix}</Text>
                  </Text>
                  <Text style={s.statLabel}>{st.label}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Foto (PNG sin fondo: se apoya directo sobre el escenario) */}
        <View style={[s.photoWrap, wide ? { flex: 1, height: 560 } : { height: 380 }]}>
          <Image source={hero.photo} style={s.photo} resizeMode="cover" />
        </View>
      </View>
    </Section>
  );
}

const s = StyleSheet.create({
  name: { fontFamily: serifSemiStack, fontSize: 22, color: colors.white },
  title: { fontFamily: serifSemiStack, color: colors.white, marginTop: 28 },
  question: { fontFamily: serifSemiStack, color: colors.white, marginTop: 28 },
  text: { fontFamily: serifSemiStack, color: colors.white, marginTop: 14 },

  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 28 },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 10,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    backgroundColor: 'rgba(15, 8, 30, 0.78)',
  },
  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statNumber: { fontFamily: serifSemiStack, fontSize: 26, color: colors.white },
  statLabel: {
    fontFamily: sansMediumStack,
    fontSize: 9,
    letterSpacing: 1,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },

  photoWrap: { width: '100%' },
  photo: { width: '100%', height: '100%' },
});
