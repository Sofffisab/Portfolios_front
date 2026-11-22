import { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { colors, serifStack, sansMediumStack } from '../theme';


// Lleva la vista a la sección con ese id (nativeID), como los #anclas del HTML.
export function scrollToSection(id) {
  if (typeof document === 'undefined') return;
  const el = document.getElementById(id);
  if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Header reutilizable (sticky, con menú hamburguesa desplegable).
 *
 * Props:
 *  - brand      texto del logo                       (default 'SOFÍA')
 *  - brandIcon  símbolo junto al logo                (default '✦')
 *  - items      [{ id, label, icon, iconColor }]     ítems del menú
 *  - onSelect   (id) => void  al elegir un ítem o el logo (default: scroll a la sección)
 *  - homeId     id al que lleva el logo              (default 'inicio')
 */
export default function Header({
  brand = 'SOFÍA',
  brandIcon = '✦',
  items = [],
  onSelect = scrollToSection,
  homeId = 'inicio',
}) {
  const { width } = useWindowDimensions();
  const sm = width >= 640;
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const btnRef = useRef(null);

  // Cerrar al hacer click afuera y con Escape
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onClick = (e) => {
      const m = menuRef.current;
      const b = btnRef.current;
      if (m && m.contains && m.contains(e.target)) return;
      if (b && b.contains && b.contains(e.target)) return;
      setOpen(false);
    };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('click', onClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <View style={s.header}>
      <View style={[s.inner, { paddingHorizontal: sm ? 32 : 16 }]}>
        {/* Logo */}
        <Pressable onPress={() => onSelect(homeId)} accessibilityRole="link" style={s.logo}>
          {({ hovered }) => (
            <>
              <Text
                style={[
                  s.logoText,
                  { fontSize: sm ? 26 : 24, letterSpacing: (sm ? 26 : 24) * 0.22 },
                  hovered && { color: colors.amber100 },
                ]}
              >
                {brand}
              </Text>
              <Text
                style={[
                  s.logoStar,
                  { fontSize: sm ? 20 : 18 },
                  hovered && { transform: 'rotate(45deg)' },
                ]}
              >
                {brandIcon}
              </Text>
            </>
          )}
        </Pressable>

        {/* Menú hamburguesa */}
        <View style={{ position: 'relative' }}>
          <Pressable
            ref={btnRef}
            accessibilityLabel="Abrir menú de navegación"
            aria-expanded={open}
            onPress={() => setOpen((o) => !o)}
            style={({ hovered }) => [s.menuBtn, hovered && s.menuBtnHover]}
          >
            {open ? <CloseIcon /> : <BurgerIcon />}
          </Pressable>

          {/* Menú desplegable */}
          {open && (
            <View ref={menuRef} style={s.dropdown}>
              {items.map((it) => (
                <Pressable
                  key={it.id}
                  accessibilityRole="link"
                  onPress={() => {
                    setOpen(false);
                    onSelect(it.id);
                  }}
                  style={({ hovered }) => [s.item, hovered && s.itemHover]}
                >
                  {({ hovered }) => (
                    <>
                      <Text style={[s.itemText, hovered && { color: colors.amber200 }]}>{it.label}</Text>
                      <Text style={[s.itemIcon, { color: it.iconColor }]}>{it.icon}</Text>
                    </>
                  )}
                </Pressable>
              ))}
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

// Iconos del SVG original (viewBox 24, trazo 2, 20x20) dibujados con Views
const U = 20 / 24;
function BurgerIcon() {
  return (
    <View style={{ width: 20, height: 20 }}>
      {[7, 12, 17].map((y) => (
        <View
          key={y}
          style={{
            position: 'absolute',
            left: 4 * U,
            top: y * U - U,
            width: 16 * U,
            height: 2 * U,
            borderRadius: U,
            backgroundColor: 'currentColor',
          }}
        />
      ))}
    </View>
  );
}
function CloseIcon() {
  const len = 12 * Math.SQRT2 * U + 2 * U;
  return (
    <View style={{ width: 20, height: 20 }}>
      {[45, -45].map((deg) => (
        <View
          key={deg}
          style={{
            position: 'absolute',
            left: 10 - len / 2,
            top: 10 - U,
            width: len,
            height: 2 * U,
            borderRadius: U,
            backgroundColor: 'currentColor',
            transform: `rotate(${deg}deg)`,
          }}
        />
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 40,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(253, 230, 138, 0.12)',
    backgroundColor: 'rgba(11, 6, 22, 0.6)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
  },
  inner: {
    width: '100%',
    maxWidth: 1440,
    alignSelf: 'center',
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  logo: { flexDirection: 'row', alignItems: 'center', columnGap: 10 },
  logoText: {
    fontFamily: serifStack,
    color: '#ffffff',
    transitionProperty: 'color',
    transitionDuration: '150ms',
  },
  logoStar: {
    color: colors.amber300,
    filter: 'drop-shadow(0 0 10px rgba(245, 208, 118, 0.65))',
    transitionProperty: 'transform',
    transitionDuration: '300ms',
  },

  menuBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(252, 211, 77, 0.35)',
    backgroundColor: 'rgba(21, 12, 41, 0.85)',
    color: colors.amber200,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 0 18px rgba(245, 208, 118, 0.14)',
    transitionProperty: 'background-color, border-color',
    transitionDuration: '150ms',
  },
  menuBtnHover: {
    backgroundColor: 'rgba(252, 211, 77, 0.15)',
    borderColor: 'rgba(252, 211, 77, 0.75)',
  },

  dropdown: {
    position: 'absolute',
    right: 0,
    top: 44 + 12,
    width: 256,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(252, 211, 77, 0.35)',
    padding: 10,
    rowGap: 4,
    // Panel de vidrio (glass-card)
    backgroundImage: 'linear-gradient(155deg, rgba(21, 13, 38, 0.84) 0%, rgba(12, 7, 24, 0.90) 100%)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    transitionProperty: 'background-color',
    transitionDuration: '150ms',
  },
  itemHover: { backgroundColor: 'rgba(252, 211, 77, 0.15)' },
  itemText: {
    fontFamily: sansMediumStack,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 12 * 0.15,
    textTransform: 'uppercase',
    color: colors.purple100,
    transitionProperty: 'color',
    transitionDuration: '150ms',
  },
  itemIcon: { fontSize: 12, lineHeight: 16 },
});
