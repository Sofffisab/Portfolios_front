import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import Section from './Section';
import { colors, palette, serifRegularStack, serifSemiStack } from '../theme';

const ensemble = {
  left: {
    label: 'Aporte escenico',
    title: 'Lo que traigo al elenco',
    chips: [
      'Flexibilidad y carisma (Patin)',
      'Oficio y habilidad (+10 años)',
      'Carisma y expresion (Teatro)',
      'Versatilidad vocal (Mi3-Sol6)',
      'Disciplina',
      'Aprendo rapido',
    ],
    favoritesLabel: 'Obras favoritas:',
    favorites: ['In the heights', 'Billy Ballot', 'Lila lavanda'],
  },
  right: {
    label: 'Formacion actual y bases',
    title: 'Recorrido artistico',
    current: {
      title: 'Entrenamiento actual:',
      chips: [
        'Teatro y musical: estudio Zaiz Waber',
        'Canto: Alu Bai',
        'Patinaje: Estrella de maldonado',
      ],
    },
    base: {
      title: 'Trayectoria base',
      chips: ['Desde los 5 años: Patinaje en campo', 'Desde los 6 años: Teatro con Javier Zain'],
    },
  },
};

// Pastilla con anillo (capa externa oscura + capa interna violeta)
function Chip({ children, size = 'lg', style }) {
  const big = size === 'lg';
  return (
    <View style={[s.chipOuter, { borderRadius: big ? 40 : 22, padding: big ? 6 : 3 }, style]}>
      <View
        style={[
          s.chip,
          { borderRadius: big ? 34 : 18, paddingVertical: big ? 14 : 7, paddingHorizontal: big ? 26 : 16 },
        ]}
      >
        <Text style={[s.chipText, { fontSize: big ? 17 : size === 'md' ? 13 : 12 }]}>{children}</Text>
      </View>
    </View>
  );
}

export default function EnsembleSection() {
  const { width } = useWindowDimensions();
  const wide = width >= 900;
  const { left, right } = ensemble;

  return (
    <Section id="elenco-formacion" style={{ paddingVertical: 40, paddingBottom: 80 }}>
      <View style={{ flexDirection: wide ? 'row' : 'column', gap: wide ? 40 : 36 }}>
        {/* Aporte escénico */}
        <View style={{ flex: wide ? 1.35 : undefined }}>
          <Text style={s.label}>{left.label}</Text>
          <Text style={[s.heading, { fontSize: wide ? 42 : 32 }]}>{left.title}</Text>

          <View style={s.grid}>
            {left.chips.map((c) => (
              <View key={c} style={{ width: wide ? '50%' : '100%', padding: 7 }}>
                <Chip>{c}</Chip>
              </View>
            ))}
          </View>

          <View style={{ padding: 7 }}>
            <View style={[s.chipOuter, { borderRadius: 40, padding: 6 }]}>
              <View style={[s.chip, s.favorites]}>
                <Text style={[s.chipText, { fontSize: 18 }]}>{left.favoritesLabel}</Text>
                {left.favorites.map((f) => (
                  <Chip key={f} size="md" style={{ backgroundColor: 'transparent' }}>
                    {f}
                  </Chip>
                ))}
              </View>
            </View>
          </View>
        </View>

        {/* Formación */}
        <View style={{ flex: wide ? 1 : undefined }}>
          <Text style={s.label}>{right.label}</Text>
          <Text style={[s.heading, { fontSize: wide ? 42 : 32 }]}>{right.title}</Text>

          <View style={s.card}>
            <Text style={s.cardTitle}>{right.current.title}</Text>
            {right.current.chips.map((c) => (
              <Chip key={c} size="md" style={{ marginTop: 10 }}>
                {c}
              </Chip>
            ))}
          </View>

          <View style={[s.card, { marginTop: 18 }]}>
            <Text style={s.cardTitle}>{right.base.title}</Text>
            {right.base.chips.map((c) => (
              <Chip key={c} size="sm" style={{ marginTop: 8 }}>
                {c}
              </Chip>
            ))}
          </View>
        </View>
      </View>
    </Section>
  );
}

const s = StyleSheet.create({
  label: { fontFamily: serifRegularStack, fontSize: 15, color: colors.white },
  heading: { fontFamily: serifSemiStack, color: colors.white, marginTop: 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -7, marginTop: 18 },

  chipOuter: {
    backgroundColor: palette.chipOuter,
    boxShadow: '0 6px 18px -8px rgba(0,0,0,0.7)',
  },
  chip: {
    backgroundColor: palette.chip,
    borderWidth: 1,
    borderColor: palette.chipRing,
    alignItems: 'flex-start',
  },
  chipText: { fontFamily: serifSemiStack, color: colors.white },

  favorites: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    columnGap: 14,
    rowGap: 8,
    borderRadius: 34,
    paddingVertical: 14,
    paddingHorizontal: 26,
  },

  card: {
    marginTop: 18,
    borderRadius: 40,
    paddingVertical: 18,
    paddingHorizontal: 20,
    backgroundColor: '#5a1a9a',
    backgroundImage: 'linear-gradient(160deg, #6a22b0 0%, #4f1590 100%)',
    boxShadow: '0 12px 30px -12px rgba(0,0,0,0.7)',
  },
  cardTitle: { fontFamily: serifSemiStack, fontSize: 17, color: colors.white, textAlign: 'center' },
});
