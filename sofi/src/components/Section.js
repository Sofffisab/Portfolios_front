import { View, useWindowDimensions } from 'react-native';

// Contenedor de cada sección: ancho máximo centrado + id para el menú.
export default function Section({ id, children, style }) {
  const { width } = useWindowDimensions();
  return (
    <View
      nativeID={id}
      style={[
        { width: '100%', alignItems: 'center', scrollMarginTop: 64, paddingHorizontal: width >= 640 ? 32 : 16 },
        style,
      ]}
    >
      <View style={{ width: '100%', maxWidth: 1200 }}>{children}</View>
    </View>
  );
}
