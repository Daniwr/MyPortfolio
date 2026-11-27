import React from 'react';
import { Image, View, Text, StyleSheet, ScrollView, TouchableOpacity, } from 'react-native';
import CustomHeader from '../components/CustomHeader';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

const PROFILE_IMAGE = require('../../assets/MyPortfolio_profile.jpeg');

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <CustomHeader title="Mi portfolio" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.photoFrame}>
            <View style={styles.photoPlaceholder}>
              {PROFILE_IMAGE ? (
                <Image source={PROFILE_IMAGE} style={styles.profileImage} />
              ) : (
                <Ionicons name="person" size={68} color={COLORS.primaryBlue} />
              )}
            </View>
          </View>
          <Text style={styles.name}>Doustan Mireles</Text>
          <Text style={styles.degree}>Software Engineer · UTLD</Text>
          <Text style={styles.bio}>
            Student of Software Engineering passionate about mobile and web development, technological innovation, and creating useful solutions.
          </Text>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => navigation.navigate('Sobre mí')}
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>About Me</Text>
            <Ionicons name="arrow-forward" size={18} color="#FFF" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.screenBackground },
  content: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  profileCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 24,
    padding: 28,
    alignItems: 'center',
    elevation: 3,
  },
  photoFrame: {
    width: 144,
    height: 144,
    borderRadius: 72,
    padding: 6,
    marginBottom: 20,
    backgroundColor: COLORS.bannerBg,
  },
  photoPlaceholder: {
    flex: 1,
    borderRadius: 66,
    backgroundColor: '#DCEBFF',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  profileImage: { width: '100%', height: '100%' },
  name: {
    color: COLORS.textPrimary,
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
  },
  degree: {
    color: COLORS.primaryBlue,
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 8,
  },
  bio: {
    fontSize: 15,
    lineHeight: 23,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginVertical: 18,
  },
  primaryButton: {
    backgroundColor: COLORS.primaryBlue,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonText: { color: '#FFF', fontWeight: '700', fontSize: 15 },
});