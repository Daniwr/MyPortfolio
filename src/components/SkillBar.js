import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

export default function SkillBar({ name, percentage, icon, color, textColor }) {
  return (
    <View style={styles.skillCard}>
      {/* Icon Badge */}
      <View style={[styles.iconBadge, { backgroundColor: color }]}>
        <Text style={[styles.iconText, textColor && { color: textColor }]}>
          {icon}
        </Text>
      </View>

      {/* Progress Details */}
      <View style={styles.skillDetails}>
        <View style={styles.skillHeader}>
          <Text style={styles.skillName}>{name}</Text>
          <Text style={styles.percentageText}>{percentage}%</Text>
        </View>

        {/* Progress Bar Track & Fill */}
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: `${percentage}%` }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  skillCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
  },
  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  iconText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 18,
  },
  skillDetails: {
    flex: 1,
  },
  skillHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  skillName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  percentageText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.primaryBlue,
    borderRadius: 4,
  },
});