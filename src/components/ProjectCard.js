import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

export default function ProjectCard({ title, description, tags, icon, onPress }) {
  return (
    <TouchableOpacity style={styles.projectCard} activeOpacity={0.8} onPress={onPress}>
      {/* Thumbnail / Placeholder Icon */}
      <View style={styles.thumbnailPlaceholder}>
        <Ionicons name={icon} size={36} color={COLORS.primaryBlue} />
      </View>

      {/* Info Container */}
      <View style={styles.projectInfo}>
        <View style={styles.titleRow}>
          <Text style={styles.projectTitle}>{title}</Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.textSecondary} />
        </View>

        <Text style={styles.projectDescription}>{description}</Text>

        {/* Tech Tags */}
        <View style={styles.tagRow}>
          {tags.map((tag, idx) => (
            <View key={idx} style={styles.tagChip}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  projectCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },
  thumbnailPlaceholder: {
    height: 120,
    backgroundColor: '#EEF2FF',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  projectInfo: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  projectTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  projectDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginVertical: 6,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 4,
  },
  tagChip: {
    backgroundColor: '#EFF6FF',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primaryBlue,
  },
});