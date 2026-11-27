import { useState } from 'react';
import { View, Text, TextInput, Pressable, Linking, Platform, StyleSheet, useWindowDimensions } from 'react-native';
import Section from './Section';
import { colors, serifSemiStack } from '../theme';

export const CONTACT = {
  email: 'sofibels@gmail.com',
  instagram: 'isa.no.existe',
};

const MAX = 5000;

// Envío directo con Web3Forms (sin backend): el mensaje llega por mail a CONTACT.email.
// La clave se genera gratis en https://web3forms.com ingresando sofibels@gmail.com
// y se pone en .env como EXPO_PUBLIC_WEB3FORMS_KEY=xxxxxxxx  (o directamente acá abajo).
const WEB3FORMS_KEY = process.env.EXPO_PUBLIC_WEB3FORMS_KEY || '';

async function sendMail(message) {
  if (!WEB3FORMS_KEY) {
    // Sin clave configurada: abre el programa de correo como respaldo
    const url = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Mensaje desde tu portfolio')}&body=${encodeURIComponent(message)}`;
    if (Platform.OS === 'web') window.location.href = url;
    else Linking.openURL(url);
    return true;
  }
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: 'Mensaje desde tu portfolio',
      from_name: 'Portfolio Sofía',
      message,
    }),
  });
  const data = await res.json();
  return !!data.success;
}

// Pantalla "Contactos" (datos + botón) y, al tocar el botón, la pantalla del mensaje.
export default function ContactSection() {
  const { width } = useWindowDimensions();
  const wide = width >= 700;
  const [writing, setWriting] = useState(false);
  const [text, setText] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const submit = async () => {
    if (!text.trim() || status === 'sending') return;
    setStatus('sending');
    try {
      const ok = await sendMail(text);
      setStatus(ok ? 'sent' : 'error');
      if (ok) setText('');
    } catch (e) {
      setStatus('error');
    }
  };

  return (
    <Section id="contacto" maxWidth={790}>
      <View style={[s.panel, wide ? s.panelWide : s.panelNarrow]}>
        {!writing ? (
          <>
            <Text style={[s.title, { fontSize: wide ? 40 : 32 }]}>Contactos</Text>
            <View style={{ marginTop: wide ? 22 : 16, rowGap: wide ? 22 : 12, alignSelf: 'stretch', paddingHorizontal: wide ? 83 : 0 }}>
              <Text style={[s.info, { fontSize: wide ? 38 : 22 }]}>Mail: {CONTACT.email}</Text>
              <Text style={[s.info, { fontSize: wide ? 38 : 22 }]}>Instagram: {CONTACT.instagram}</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={() => setWriting(true)}
              style={({ hovered }) => [s.button, { marginTop: wide ? 18 : 20 }, hovered && s.buttonHover]}
            >
              <Text style={[s.buttonText, { fontSize: wide ? 29 : 24 }]}>Mandame un mail</Text>
            </Pressable>
          </>
        ) : (
          <>
            <View style={[s.box, { height: wide ? 164 : 180 }]}>
              <TextInput
                value={text}
                onChangeText={(t) => { setText(t); if (status !== 'idle') setStatus('idle'); }}
                placeholder="Escribe aqui...."
                placeholderTextColor="#000000"
                multiline
                maxLength={MAX}
                style={s.input}
              />
              <Text style={s.counter}>{text.length}/{MAX}</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={submit}
              style={({ hovered }) => [s.button, s.sendButton, hovered && s.buttonHover]}
            >
              <Text style={[s.buttonText, { fontSize: 26 }]}>{status === 'sending' ? 'Enviando...' : 'Enviar'}</Text>
            </Pressable>
            {status === 'sent' && <Text style={s.msg}>¡Mensaje enviado! Gracias.</Text>}
            {status === 'error' && <Text style={[s.msg, { color: '#ff9aa2' }]}>No se pudo enviar. Probá de nuevo.</Text>}
          </>
        )}
      </View>
    </Section>
  );
}

const s = StyleSheet.create({
  panel: { alignSelf: 'stretch', alignItems: 'center', backgroundColor: '#130e18', boxShadow: '0 16px 40px -14px rgba(0,0,0,0.7)' },
  panelWide: { borderRadius: 110, minHeight: 360, justifyContent: 'center', paddingVertical: 24, paddingHorizontal: 40 },
  panelNarrow: { borderRadius: 40, paddingVertical: 28, paddingHorizontal: 20 },
  title: { fontFamily: serifSemiStack, color: colors.white, textAlign: 'center' },
  info: { fontFamily: serifSemiStack, color: colors.white },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    minWidth: 203,
    alignItems: 'center',
    borderRadius: 30,
    backgroundColor: '#3d3037',
    transitionProperty: 'background-color',
    transitionDuration: '150ms',
  },
  buttonHover: { backgroundColor: '#55434d' },
  buttonText: { fontFamily: serifSemiStack, color: colors.white },
  box: { alignSelf: 'stretch', marginHorizontal: 15, backgroundColor: '#ffffff' },
  input: {
    flex: 1,
    padding: 3,
    paddingBottom: 22,
    fontFamily: serifSemiStack,
    fontSize: 12,
    color: '#000000',
    outlineStyle: 'none',
    textAlignVertical: 'top',
  },
  counter: { position: 'absolute', right: 3, bottom: 3, fontFamily: serifSemiStack, fontSize: 10, color: '#000' },
  msg: { fontFamily: serifSemiStack, fontSize: 18, color: '#b6f000', marginTop: 12 },
  sendButton: { marginTop: 30, paddingVertical: 8 },
});
