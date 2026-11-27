import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useWindowDimensions
} from 'react-native';
import CustomHeader from '../components/CustomHeader';
import { COLORS } from '../theme/colors';

const SKILLS = [
  { name: 'JavaScript', percentage: 58, icon: 'JS', color: '#F7DF1E', textColor: '#000' },
  { name: 'CSS', percentage: 65, icon: '5', color: '#1572B6' },
  { name: 'HTML', percentage: 65, icon: 'H', color: '#E34C26' },
  { name: 'Python', percentage: 32, icon: '🐍', color: '#3776ab' },
  { name: 'React Native', percentage: 20, icon: '⚛', color: '#61DAFB', textColor: '#000' },
];

export default function SkillsScreen() {

  const { width, height } = useWindowDimensions();

  const isLandscape = width > height;
  const isLargeScreen = width >= 700 || (isLandscape && width >= 600);

  return (
    <View style={styles.container}>
      <CustomHeader title="Skills" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>My Skills</Text>

        <View
          style={[
            styles.skillsGrid,
            isLargeScreen && styles.skillsGridLarge
          ]}
        >
          {SKILLS.map((skill, index) => (
            <View
              key={index}
              style={[
              styles.skillCard,
              isLargeScreen && styles.skillCardLarge
              ]}
            >
              {skill.icon && (
                <View style={[styles.iconBadge, { backgroundColor: skill.color }]}>
                  <Text style={[styles.iconText, skill.textColor && { color: skill.textColor }]}>
                    {skill.icon}
                  </Text>
                </View>
              )}
              <View style={styles.skillDetails}>
                <View style={styles.skillHeader}>
                  <Text style={styles.skillName}>{skill.name}</Text>
                  <Text style={styles.percentageText}>{skill.percentage}%</Text>
                </View>
                <View style={styles.progressBarBg}>
                  <View style={[styles.progressBarFill, { width: `${skill.percentage}%` }]} />
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.banner}>
          <Text style={styles.bannerIcon}>💡</Text>
          <Text style={styles.bannerText}>Always learning to improve every day.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.screenBackground },
  content: { padding: 16 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 16 },
  skillsGrid: {
  flexDirection: 'column'
  },

  skillCard: {
    width: '100%',
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2
  },

  skillCardLarge: {
    width: '48%'
  },

  skillsGridLarge: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },

  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  iconText: { color: '#FFFFFF', fontWeight: '800', fontSize: 18 },
  skillDetails: { flex: 1 },
  skillHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  skillName: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  percentageText: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  progressBarBg: { height: 8, backgroundColor: '#E2E8F0', borderRadius: 4, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: COLORS.primaryBlue, borderRadius: 4 },
  banner: {
    backgroundColor: COLORS.bannerBg,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  bannerIcon: { fontSize: 24, marginRight: 12 },
  bannerText: { fontSize: 14, fontWeight: '600', color: COLORS.primaryBlue, flex: 1 },
});