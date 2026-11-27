import React from 'react';
import {
  Alert,
  Linking,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions
} from 'react-native';
import CustomHeader from '../components/CustomHeader';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

const CONTACT_LINKS = {
  github: 'https://github.com/Daniwr',
  linkedin: 'https://www.linkedin.com/in/daniwr',
  email: 'daniwr.ttan@gmail.com',
};

async function openContactLink(url) {
  if (!url) return;

  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert('No se pudo abrir el enlace', 'Verifica que la dirección esté configurada correctamente.');
  }
}

export default function ContactScreen() {
  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 700;
  return (
    <View style={styles.container}>
      <CustomHeader title="Contact" />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          isLargeScreen && styles.contentLarge
        ]}
      >
        <Text style={styles.heading}>Let&apos;s Connect!</Text>
        <Text style={styles.subheading}>
          You can find me on social media or reach out directly.
        </Text>

        <View style={[
          styles.grid,
          isLargeScreen && styles.gridLarge
        ]}>
          <TouchableOpacity
            style={[
              styles.contactCard,
              isLargeScreen && styles.contactCardLarge,
              !CONTACT_LINKS.github && styles.disabledContactCard
            ]}
            onPress={() => openContactLink(CONTACT_LINKS.github)}
            disabled={!CONTACT_LINKS.github}
            accessibilityRole="link"
          >
            <Ionicons name="logo-github" size={28} color="#000" />
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>GitHub</Text>
            </View>
            <Ionicons name="arrow-up-outline" size={16} color={COLORS.primaryBlue} style={{ transform: [{ rotate: '45deg' }] }} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.contactCard,
              isLargeScreen && styles.contactCardLarge,
              !CONTACT_LINKS.linkedin && styles.disabledContactCard
            ]}
            onPress={() => openContactLink(CONTACT_LINKS.linkedin)}
            disabled={!CONTACT_LINKS.linkedin}
            accessibilityRole="link"
          >
            <Ionicons name="logo-linkedin" size={28} color="#0A66C2" />
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>LinkedIn</Text>
            </View>
            <Ionicons name="arrow-up-outline" size={16} color={COLORS.primaryBlue} style={{ transform: [{ rotate: '45deg' }] }} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.contactCard,
              isLargeScreen && styles.contactCardLarge,
              !CONTACT_LINKS.email && styles.disabledContactCard
            ]}
            onPress={() => openContactLink(`mailto:${CONTACT_LINKS.email}`)}
            disabled={!CONTACT_LINKS.email}
            accessibilityRole="link"
          >
            <Ionicons name="mail" size={28} color={COLORS.primaryBlue} />
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>Send Email</Text>
            </View>
            <Ionicons name="arrow-up-outline" size={16} color={COLORS.primaryBlue} style={{ transform: [{ rotate: '45deg' }] }} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.screenBackground },
  content: {
    padding: 20,
    width: '100%',
  },
  heading: { fontSize: 24, fontWeight: '800', color: COLORS.textPrimary },
  subheading: { fontSize: 14, color: COLORS.textSecondary, marginTop: 4, marginBottom: 24 },
  grid: { gap: 12 },
  contactCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },
  cardText: { flex: 1, marginLeft: 12 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary },
  cardHandle: { fontSize: 13, color: COLORS.textSecondary },
  disabledContactCard: { opacity: 0.65 },
  gridLarge: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    maxWidth: 1000,
    width: '100%',
    alignSelf: 'center',
  },
  contactCardLarge: {
    width: '48%',
  }, 
});