import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme';
const links = ['Inicio', 'Sobre mi', 'Contacto'];

export default function Header({ active }) {
  const navigation = useNavigation();

  return (
    <View style={s.header}>
      <Text style={s.name}>Ignacio Oliver Slotnisky</Text>
      <View style={s.nav}>
        {links.map((l) => (
          <TouchableOpacity
            key={l}
            onPress={() => navigation.navigate(l)}
            style={[s.link, l === active && s.active]}
          >
            <Text style={[s.linkText, l === active && s.activeText]}>{l}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  header: {
    backgroundColor: colors.bg,
    height: 89,
    paddingHorizontal: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: { fontFamily: 'PlayfairDisplay_400Regular', fontSize: 30, color: colors.green },
  nav: { flexDirection: 'row', alignItems: 'center' },
  link: { paddingHorizontal: 20, paddingVertical: 8, borderRadius: 30 },
  active: { backgroundColor: colors.green },
  linkText: { fontFamily: 'PlayfairDisplay_400Regular', fontSize: 22, color: '#000' },
  activeText: { color: colors.bg },
});