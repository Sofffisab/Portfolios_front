import { useState } from 'react';
import { View, ScrollView } from 'react-native';
import StageBackground from '../components/StageBackground';
import Header, { scrollToSection } from '../components/Header';
import HeroSection from '../components/HeroSection';
import DisciplinesSection from '../components/DisciplinesSection';
import PlaysSection from '../components/PlaysSection';
import VocalRangeSection from '../components/VocalRangeSection';
import EnsembleSection from '../components/EnsembleSection';
import ContactSection from '../components/ContactSection';
import { colors } from '../theme';

// Menú del diseño: Portfolio / Contacto
const menuItems = [
  { id: 'inicio', label: 'Portfolio' },
  { id: 'contacto', label: 'Contacto' },
];

export default function HomeScreen() {
  const [page, setPage] = useState('inicio'); // 'inicio' = portfolio, 'contacto' = pantalla de contacto

  const onSelect = (id) => {
    if (id === 'contacto') {
      setPage('contacto');
      if (typeof window !== 'undefined') window.scrollTo(0, 0);
    } else {
      setPage('inicio');
      setTimeout(() => scrollToSection(id), 50);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      {/* ===== FONDO DEL ESCENARIO (con reflectores que se mueven) ===== */}
      <StageBackground />

      {/* ===== CONTENIDO ===== */}
      <ScrollView
        style={{ flex: 1, zIndex: 10 }}
        contentContainerStyle={{ minHeight: '100vh', flexDirection: 'column' }}
      >
        <Header items={menuItems} onSelect={onSelect} />

        {page === 'contacto' ? (
          <ContactSection />
        ) : (
          <>
            <HeroSection />
            <DisciplinesSection />
            <PlaysSection />
            <VocalRangeSection />
            <EnsembleSection />
          </>
        )}
      </ScrollView>
    </View>
  );
}
