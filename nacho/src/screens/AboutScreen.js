import { useRef, useState } from 'react';
import {
  View, Text, Image, Animated, Easing, TouchableOpacity,
  StyleSheet, useWindowDimensions,
} from 'react-native';
import Header from '../components/Header';
import { colors } from '../theme';

const HEADER_H = 89;

/* ---------- Las 3 secciones ---------- */

function Who() {
  return (
    <View style={{ flex: 1, flexDirection: 'row' }}>
      <View style={{ flex: 3, paddingHorizontal: 80, paddingTop: 20 }}>
        <Text style={[s.title, { textAlign: 'center' }]}>¿Quien soy yo?</Text>
        <Text style={[s.body, { marginTop: 40 }]}>
          Mi nombre es Ignacio David Oliver Slotnisky, un estudiante de la facultad de
          ciencias economicas de la UBA que esta actualmente en el 3 año de la carrera de
          economia. Soy una persona estudiosa y dedicada, ofrenciendome para realizar todo
          tipos de trabajos en torno a trabajos bancarios entre otros.
        </Text>
      </View>
      <Image
        source={require('../../assets/nacho.png')}
        style={{ flex: 1 }}
        resizeMode="cover"
      />
    </View>
  );
}

function Skills() {
  return (
    <View style={{ flex: 1, paddingHorizontal: 66, paddingTop: 20 }}>
      <Text style={s.title}>Mis habilidades</Text>
      <Text style={[s.body, { marginTop: 10 }]}>
        Con mis capacidades adquiridas en mis estudios y trabajos, puedo ser capaz de
        realizar muchas tareas como:
      </Text>
      <Text style={[s.body, { marginTop: 40 }]}>. Hacer resumenes de banco</Text>
      <Text style={[s.body, { marginTop: 40 }]}>. Realizar analisis de datos economicos</Text>
      <Text style={[s.body, { marginTop: 40 }]}>.Realizar presupuestos y auditorias</Text>
    </View>
  );
}

const refs = [
  {
    name: 'Carlos Perez',
    role: 'Jefe del banco Santander',
    text: '“Ignacio es una persona dedicada y trabajadora, pudiendo cumplir los trabajos que le fueron asignados, llevandose muy bien con sus compañeros.”',
  },
  {
    name: 'Juan Gonzales',
    role: 'Compañero de Ignacio',
    text: '“Nacho es un compañero enxcelenete con el que se puede trabajar bastante bien en terminos de organizacion, planificacion y en la realizacion del trabajo”',
  },
  {
    name: 'Pedro Martinez',
    role: 'Compañero de clase de Ignacio',
    text: '“Ignacio es un compañero muy trabajador y disciplinado a la hora de realizar trabajos en grupo”',
  },
];

function References() {
  return (
    <View style={{ flex: 1, paddingTop: 20 }}>
      <Text style={[s.title, { textAlign: 'center' }]}>Referencias</Text>
      <View style={s.cards}>
        {refs.map((r) => (
          <View key={r.name} style={s.card}>
            <Text style={s.cardName}>{r.name}</Text>
            <Text style={s.cardRole}>{r.role}</Text>
            <Text style={s.cardText}>{r.text}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const slides = [Who, Skills, References];

/* ---------- Pantalla con animación ---------- */

export default function AboutScreen() {
  const { height } = useWindowDimensions();
  const h = height - HEADER_H;

  const [index, setIndex] = useState(0);
  const [next, setNext] = useState(null);
  const progress = useRef(new Animated.Value(0)).current;

  const go = () => {
    if (next !== null) return; // evita doble click durante la animación
    const n = (index + 1) % slides.length;
    setNext(n);
    progress.setValue(0);
    Animated.timing(progress, {
      toValue: 1,
      duration: 400,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start(() => {
      setIndex(n);
      setNext(null);
      progress.setValue(0);
    });
  };

  const Current = slides[index];
  const Incoming = next !== null ? slides[next] : null;

  const outY = progress.interpolate({ inputRange: [0, 1], outputRange: [0, -h] }); // sube y sale
  const inY = progress.interpolate({ inputRange: [0, 1], outputRange: [h, 0] });   // entra desde abajo

  return (
    <View style={{ flex: 1, backgroundColor: colors.green }}>
      <Header active="Sobre mi" />

      <View style={{ flex: 1, overflow: 'hidden' }}>
        <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ translateY: outY }] }]}>
          <Current />
        </Animated.View>

        {Incoming && (
          <Animated.View
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: colors.green, transform: [{ translateY: inY }] },
            ]}
          >
            <Incoming />
          </Animated.View>
        )}

        <TouchableOpacity style={s.arrow} onPress={go}>
          <Text style={s.arrowText}>↓</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  title: { fontFamily: 'PlayfairDisplay_400Regular', fontSize: 60, color: colors.bg },
  body: { fontFamily: 'PlayfairDisplay_400Regular', fontSize: 34, lineHeight: 42, color: colors.bg },
  cards: { flexDirection: 'row', justifyContent: 'space-around', paddingHorizontal: 40, marginTop: 40 },
  card: { width: '27%', backgroundColor: colors.cream, borderRadius: 60, padding: 32, minHeight: 360 },
  cardName: { fontFamily: 'PlayfairDisplay_400Regular', fontSize: 36, color: colors.green },
  cardRole: { fontFamily: 'PlayfairDisplay_400Regular', fontSize: 22, color: colors.green },
  cardText: { fontFamily: 'PlayfairDisplay_400Regular', fontSize: 24, lineHeight: 32, color: colors.green, marginTop: 36 },
  arrow: { position: 'absolute', right: 20, bottom: 10, zIndex: 10 },
  arrowText: { fontSize: 56, color: colors.bg },
});