import { View, Text, Image, StyleSheet, useWindowDimensions } from 'react-native';
import Header from '../components/Header';
import { colors } from '../theme';

export default function HomeScreen() {
  const { width, height } = useWindowDimensions();
  const imgW = width * 0.36;       // ancho de la imagen
  const imgH = height - 89;        // alto = pantalla menos header

  return (
    <View style={{ flex: 1, backgroundColor: colors.green }}>
      <Header active="Inicio" />

      {/* Imagen a la derecha + triángulo verde que forma el corte diagonal */}
      <View style={{ position: 'absolute', top: 89, right: 0, width: imgW, height: imgH }}>
        <Image
          source={require('../../assets/edificio.png')}
          style={{ width: imgW, height: imgH }}
          resizeMode="cover"
        />
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 0,
            height: 0,
            borderTopWidth: imgH,
            borderRightWidth: imgW * 0.55,
            borderTopColor: colors.green,
            borderRightColor: 'transparent',
          }}
        />
      </View>

      <View style={s.content}>
        <Text style={s.tagline}>Economia · Analisis · Estrategia</Text>
        <Text style={s.title}>
          Entender la <Text style={{ color: colors.cream }}>economía.</Text>
          {'\n'}Transformar datos en decisiones.
        </Text>
        <Text style={s.subtitle}>
          Portfolio de análisis económico, investigación y visualización de datos.
        </Text>

        <View style={s.row}>
          <View style={s.pill}>
            <Text style={s.pillText}>Economista</Text>
          </View>
          <Text style={s.location}>Buenos Aires, Argentina</Text>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  content: { paddingHorizontal: 40, paddingTop: 60 },
  tagline: { fontFamily: 'PlayfairDisplay_400Regular', fontSize: 30, color: colors.bg },
  title: {
    fontFamily: 'PlayfairDisplay_400Regular',
    fontSize: 60,
    lineHeight: 60,
    color: colors.bg,
    marginTop: 16,
  },
  subtitle: {
    fontFamily: 'PlayfairDisplay_400Regular',
    fontSize: 22,
    color: colors.bg,
    marginTop: 40,
  },
  row: { flexDirection: 'row', alignItems: 'center', marginTop: 60 },
  pill: {
    backgroundColor: colors.cream,
    paddingHorizontal: 36,
    paddingVertical: 16,
    borderRadius: 40,
    marginRight: 16,
  },
  pillText: { fontFamily: 'Inter_400Regular', fontSize: 23, color: colors.green },
  location: { fontFamily: 'Inter_400Regular', fontSize: 23, color: colors.white },
});