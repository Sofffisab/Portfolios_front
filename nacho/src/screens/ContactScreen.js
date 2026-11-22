import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import { colors } from '../theme';

const items = [
  { icon: 'mail', label: 'Gmail: Ignaciodavidoliver@gmail.com' },
  { icon: 'location-sharp', label: 'Direccion: Bucarelli 3185' },
  { icon: 'call', label: 'Telefono: 1139578900' },
];

export default function ContactScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.green }}>
      <Header active="Contacto" />

      <View style={s.content}>
        <Text style={s.title}>Contacto</Text>

        <View style={s.card}>
          {items.map((i) => (
            <View key={i.icon} style={s.row}>
              <Ionicons name={i.icon} size={56} color="#000" style={s.icon} />
              <Text style={s.text}>{i.label}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  content: { flex: 1, alignItems: 'center', paddingTop: 10 },
  title: { fontFamily: 'PlayfairDisplay_400Regular', fontSize: 60, color: colors.bg },
  card: {
    backgroundColor: colors.cream,
    borderRadius: 70,
    paddingVertical: 70,
    paddingHorizontal: 20,
    marginTop: 10,
    justifyContent: 'center',
  },
  row: { flexDirection: 'row', alignItems: 'center', marginVertical: 18 },
  icon: { width: 70, textAlign: 'center', marginRight: 10 },
  text: { fontFamily: 'PlayfairDisplay_400Regular', fontSize: 40, color: colors.green },
});