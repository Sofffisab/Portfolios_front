import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import Section from './Section';
import { colors, palette, serifRegularStack, serifSemiStack } from '../theme';

const ensemble = {
  left: {
    label: 'Aporte escenico',
    title: 'Lo que traigo al elenco',
    chips: [
      'Flexibilidad y equilibrio (Patin)',
      'Oficio y habilidad (10 años)',
      'Carisma y expresion (Teatro)',
      'Versatilidad vocal (Mi3-Sol6)',
      'Disciplina',
      'Aprendo rapido',
    ],
    favoritesLabel: 'Obras favoritas:',
    favorites: ['In the heights', 'Billy Elliot'],
  },
  right: {
    label: 'Formacion actual y bases',
    title: 'Recorrido artistico',
    current: {
      title: 'Entrenamiento actual:',
      chips: [
        'Teatro y musical: estudio Seba',
        'Profe de canto: Alu Bal',
        'Patinaje: Estrella de maldonado',
      ],
    },
    base: {
      title: 'Trayectoria base',
      chips: ['Desde los 5 años: Patinaje en campo chico chico', 'Desde los 6 años: Teatro con Javier Zain'],
    },
  },
};

// Chip grande: anillo exterior oscuro + capa interior violeta
function Chip({ children }) {
  return (
    <View style={s.chipOuter}>
      <View style={s.chip}>
        <Text style={s.chipText}>{children}</Text>
      </View>
    </View>
  );
}

// Píldora brillante (entrenamiento / trayectoria / obras favoritas)
function Pill({ children, size = 'md', style }) {
  const sm = size === 'sm';
  return (
    <View style={[s.pillOuter, { borderRadius: sm ? 15 : 22, padding: sm ? 3 : 4 }, style]}>
      <View
        style={[
          s.pill,
          {
            borderRadius: sm ? 12 : 18,
            paddingVertical: sm ? 3 : 3,
            paddingHorizontal: sm ? 12 : 14,
          },
        ]}
      >
        <Text style={[s.pillText, { fontSize: sm ? 13.4 : 19.5 }]}>{children}</Text>
      </View>
    </View>
  );
}

export default function EnsembleSection() {
  const { width } = useWindowDimensions();
  const wide = width >= 900;
  const { left, right } = ensemble;

  return (
    <Section id="elenco-formacion" maxWidth={1144} style={{ paddingVertical: 24 }}>
      <View style={{ flexDirection: wide ? 'row' : 'column', gap: wide ? 8 : 32 }}>
        {/* Aporte escénico */}
        <View style={{ flex: wide ? 730 : undefined }}>
          <Text style={s.label}>{left.label}</Text>
          <Text style={[s.heading, { fontSize: wide ? 53 : 34 }]}>{left.title}</Text>

          <View style={s.grid}>
            {left.chips.map((c) => (
              <View key={c} style={{ width: wide ? '50%' : '100%', paddingHorizontal: 4, paddingVertical: 4.5 }}>
                <Chip>{c}</Chip>
              </View>
            ))}
          </View>

          <View style={{ paddingHorizontal: 4, paddingVertical: 4.5 }}>
            <View style={[s.chipOuter, s.favoritesOuter]}>
              <View style={[s.chip, s.favorites]}>
                <Text style={s.favoritesLabel}>{left.favoritesLabel}</Text>
                {left.favorites.map((f) => (
                  <Pill key={f}>{f}</Pill>
                ))}
              </View>
            </View>
          </View>
        </View>

        {/* Formación */}
        <View style={{ flex: wide ? 410 : undefined }}>
          <Text style={s.label}>{right.label}</Text>
          <Text style={[s.heading, { fontSize: wide ? 53 : 34 }]}>{right.title}</Text>

          <View style={[s.card, { maxWidth: 360 }]}>
            <View style={s.cardInner}>
              <Text style={s.cardTitle}>{right.current.title}</Text>
              {right.current.chips.map((c) => (
                <Pill key={c} style={{ marginTop: 9 }}>
                  {c}
                </Pill>
              ))}
            </View>
          </View>

          <View style={[s.card, s.baseCard, { maxWidth: 360 }]}>
            <View style={[s.cardInner, { borderRadius: 46, paddingBottom: 12 }]}>
              <Text style={[s.cardTitle, { fontSize: 24 }]}>{right.base.title}</Text>
              {right.base.chips.map((c) => (
                <Pill key={c} size="sm" style={{ marginTop: 5 }}>
                  {c}
                </Pill>
              ))}
            </View>
          </View>
        </View>
      </View>
    </Section>
  );
}

const s = StyleSheet.create({
  label: { fontFamily: serifRegularStack, fontSize: 26, lineHeight: 30, color: colors.white },
  heading: { fontFamily: serifSemiStack, color: colors.white, lineHeight: 58, marginTop: -6 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4, marginTop: 8 },

  chipOuter: {
    backgroundColor: palette.chipOuter,
    borderRadius: 40,
    padding: 8,
    boxShadow: '0 6px 18px -8px rgba(0,0,0,0.7)',
  },
  chip: {
    backgroundColor: palette.chipInner,
    borderRadius: 32,
    paddingVertical: 14,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  chipText: { fontFamily: serifSemiStack, fontSize: 23.5, lineHeight: 30, color: colors.white },

  favoritesOuter: { borderRadius: 42 },
  favorites: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: 14,
    rowGap: 8,
    paddingVertical: 9,
    paddingLeft: 54,
    paddingRight: 26,
    borderRadius: 34,
  },
  favoritesLabel: { fontFamily: serifSemiStack, fontSize: 26.5, lineHeight: 30, color: colors.white, marginRight: 14 },

  pillOuter: { backgroundColor: palette.pillOuter },
  pill: { backgroundColor: palette.pillInner },
  pillText: { fontFamily: serifSemiStack, color: colors.white },

  card: {
    marginTop: 10,
    borderRadius: 42,
    padding: 14,
    backgroundColor: palette.chipOuter,
    boxShadow: '0 12px 30px -12px rgba(0,0,0,0.7)',
  },
  baseCard: { marginTop: 9, borderRadius: 54, paddingVertical: 10, paddingHorizontal: 14 },
  cardInner: {
    borderRadius: 30,
    paddingTop: 12,
    paddingBottom: 14,
    paddingHorizontal: 4,
    backgroundColor: palette.chipInner,
  },
  cardTitle: { fontFamily: serifSemiStack, fontSize: 27, lineHeight: 32, color: colors.white, textAlign: 'center' },
});
