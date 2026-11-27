import { View, Text, Image, StyleSheet, useWindowDimensions } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Section from './Section';
import { colors, serifSemiStack, serifBoldStack, numberStack, sansMediumStack } from '../theme';

const hero = {
  title: 'Portfolio artistico',
  question: '¿Que quiero transmitir?',
  text:
    'que me contraten, que soy una actriz multidisciplina centrada en comedia musical, que soy muy buena en todo lo que hago y tengo una gran variedad de talentos',
  photo: require('../../assets/sofia.png'),
  stats: [
    { icon: 'roller-skate', n: '12', suffix: '+', label: 'AÑOS EN PATINAJE ARTÍSTICO', color: '#ff2d8a' },
    { icon: 'drama-masks', n: '9', suffix: '+', label: 'AÑOS EN TEATRO & ESCENA', color: '#c026d3' },
    { icon: 'music-note', n: '3', suffix: '+ OCT', label: 'RANGO VOCAL LÍRICO & POP', color: '#22d3ee' },
  ],
};

const PHOTO_W = 320;
const PHOTO_H = 426; // foto completa (382x509 a 320 de ancho)

export default function HeroSection() {
  const { width } = useWindowDimensions();
  const wide = width >= 900;

  return (
    <Section id="inicio" maxWidth={1084} style={{ paddingTop: wide ? 0 : 24 }}>
      <View
        style={{
          flexDirection: wide ? 'row' : 'column-reverse',
          alignItems: wide ? 'center' : 'center',
          justifyContent: 'space-between',
          columnGap: 24,
        }}
      >
        <View style={{ flex: wide ? 1 : undefined, width: wide ? undefined : '100%', maxWidth: 740, paddingTop: wide ? 0 : 20 }}>
          <Text style={[s.title, { fontSize: wide ? 40.5 : 32 }]}>{hero.title}</Text>
          <Text style={[s.question, { fontSize: wide ? 30.5 : 24 }]}>{hero.question}</Text>
          <Text style={[s.text, { fontSize: wide ? 25.5 : 19, lineHeight: wide ? 49 : 36 }]}>{hero.text}</Text>

          <View style={s.stats}>
            {hero.stats.map((st) => (
              <View key={st.label} style={s.stat}>
                <View style={[s.statIcon, { borderColor: st.color, backgroundColor: st.color + '33' }]}>
                  <MaterialCommunityIcons name={st.icon} size={16} color="#ffffff" />
                </View>
                <View style={{ flexShrink: 1 }}>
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

        {/* Foto (PNG sin fondo: se apoya directo sobre el escenario). Se ve de la cabeza a los hombros. */}
        <View style={[s.photoWrap, { width: wide ? PHOTO_W : '100%', maxWidth: PHOTO_W, height: wide ? PHOTO_H : undefined, marginTop: wide ? -36 : 0 }]}>
          <Image source={hero.photo} style={{ width: '100%', aspectRatio: 382 / 509 }} resizeMode="cover" />
        </View>
      </View>
    </Section>
  );
}

const s = StyleSheet.create({
  title: { fontFamily: serifSemiStack, color: colors.white, lineHeight: 46 },
  question: { fontFamily: serifSemiStack, color: colors.white, marginTop: 22, lineHeight: 36 },
  text: { fontFamily: serifBoldStack, color: colors.white, marginTop: 14 },

  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 24, maxWidth: 620 },
  stat: {
    flex: 1,
    minWidth: 180,
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 10,
    paddingVertical: 9,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    backgroundColor: 'rgba(13, 15, 26, 0.88)',
  },
  statIcon: {
    width: 30,
    height: 30,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statNumber: { fontFamily: numberStack, fontSize: 22, lineHeight: 26, color: colors.white },
  statLabel: {
    fontFamily: sansMediumStack,
    fontSize: 7.5,
    letterSpacing: 0.6,
    color: 'rgba(255,255,255,0.72)',
    marginTop: 1,
  },

  photoWrap: { overflow: 'hidden' },
});
