import { View, useWindowDimensions } from 'react-native';

// Contenedor de cada sección: ancho máximo centrado + id para el menú.
// Cada sección ocupa la pantalla entre el header (64px) y el piso del escenario (15vh)
// y su contenido queda centrado ahí, como en el diseño.
export default function Section({ id, children, style, maxWidth = 1200 }) {
  const { width } = useWindowDimensions();
  return (
    <View
      nativeID={id}
      style={[
        {
          width: '100%',
          alignItems: 'center',
          justifyContent: 'center',
          scrollMarginTop: 64,
          minHeight: 'calc(100vh - 64px)',
          paddingBottom: '15vh',
          paddingHorizontal: width >= 640 ? 32 : 16,
        },
        style,
      ]}
    >
      <View style={{ width: '100%', maxWidth }}>{children}</View>
    </View>
  );
}
