import { View, ScrollView } from 'react-native';
import StageBackground from '../components/StageBackground';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import DisciplinesSection from '../components/DisciplinesSection';
import PlaysSection from '../components/PlaysSection';
import VocalRangeSection from '../components/VocalRangeSection';
import EnsembleSection from '../components/EnsembleSection';
import { colors } from '../theme';

const menuItems = [
  { id: 'inicio', label: 'Inicio', icon: '✦', iconColor: '#fcd34d' },
  { id: 'disciplinas-foco', label: 'Disciplinas en Foco', icon: '→', iconColor: '#f9a8d4' },
  { id: 'repertorio', label: 'Programa de Mano', icon: '→', iconColor: '#7dd3fc' },
  { id: 'elenco-formacion', label: 'Elenco y Formación', icon: '→', iconColor: '#6ee7b7' },
  { id: 'registro-vocal', label: 'Extensión Vocal', icon: '🎹', iconColor: '#fcd34d' },
];

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      {/* ===== FONDO DEL ESCENARIO (con reflectores que se mueven) ===== */}
      <StageBackground />

      {/* ===== CONTENIDO ===== */}
      <ScrollView
        style={{ flex: 1, zIndex: 10 }}
        contentContainerStyle={{ minHeight: '100vh', flexDirection: 'column' }}
      >
        <Header items={menuItems} />

        <HeroSection />
        <DisciplinesSection />
        <PlaysSection />
        <VocalRangeSection />
        <EnsembleSection />
      </ScrollView>
    </View>
  );
}
