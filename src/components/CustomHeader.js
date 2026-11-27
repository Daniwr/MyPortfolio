import React, { useState } from 'react';
import { Modal, Pressable, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

const MENU_ITEMS = [
  { label: 'Inicio', route: 'Inicio', icon: 'home-outline' },
  { label: 'Sobre mí', route: 'Sobre mí', icon: 'person-outline' },
  { label: 'Habilidades', route: 'Habilidades', icon: 'hardware-chip-outline' },
  { label: 'Proyectos', route: 'Proyectos', icon: 'folder-outline' },
  { label: 'Contacto', route: 'Contacto', icon: 'mail-outline' },
];

export default function CustomHeader({ title }) {
  const navigation = useNavigation();
  const route = useRoute();
  const [menuVisible, setMenuVisible] = useState(false);

  return (
    <SafeAreaView style={styles.headerContainer}>
      <View style={styles.headerContent}>
        <Text style={styles.headerTitle}>{title}</Text>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setMenuVisible(true)}
          accessibilityRole="button"
          accessibilityLabel="Abrir menú de navegación"
          accessibilityState={{ expanded: menuVisible }}
        >
          <Ionicons name="menu" size={26} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <View style={styles.modalContainer}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setMenuVisible(false)}
            accessibilityLabel="Cerrar menú"
          />
          <View style={styles.menu}>
            {MENU_ITEMS.map((item) => {
              const isSelected = route.name === item.route;
              return (
                <TouchableOpacity
                  key={item.route}
                  style={[styles.menuItem, isSelected && styles.selectedMenuItem]}
                  onPress={() => {
                    setMenuVisible(false);
                    navigation.navigate(item.route);
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                >
                  <Ionicons
                    name={item.icon}
                    size={20}
                    color={isSelected ? COLORS.primaryBlue : COLORS.textSecondary}
                  />
                  <Text style={[styles.menuLabel, isSelected && styles.selectedMenuLabel]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: COLORS.headerBackground,
  },
  headerContent: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  menuButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalContainer: {
    flex: 1,
  },
  menu: {
    position: 'absolute',
    top: 112,
    right: 16,
    minWidth: 208,
    paddingVertical: 8,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 14,
    elevation: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
  },
  menuItem: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 12,
  },
  selectedMenuItem: {
    backgroundColor: COLORS.bannerBg,
  },
  menuLabel: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '500',
  },
  selectedMenuLabel: {
    color: COLORS.primaryBlue,
    fontWeight: '700',
  },
});