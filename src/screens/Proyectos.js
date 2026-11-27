
import React, { useState } from 'react';
import {
  Alert,
  Linking,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  useWindowDimensions
} from 'react-native';

import CustomHeader from '../components/CustomHeader';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

const PROJECTS = [
  {
    id: 1,
    title: 'Interactive Map',
    description: 'An interactive map application for exploring locations.',
    tags: ['JavaScript', 'CSS', 'Google Maps'],
    icon: 'map-outline',
    link: 'https://daniwr.github.io/Interactive-Map/',
  },
  {
    id: 2,
    title: 'Automatic Light Control System',
    description: 'A system that controls lighting automatically.',
    tags: ['JavaScript', 'Arduino', 'Vite'],
    icon: 'bulb-outline',
    link: 'https://exercise1-fe.onrender.com/',
  },
  {
    id: 4,
    title: 'Profolio App',
    description: 'Aplicacion desarrollada durante el curso de desarrollo movil',
    tags: ['React Native', 'TypeScript'],
    icon: 'briefcase-outline',
    link: 'https://exercise1-fe.onrender.com/'
  }
];

async function openProjectLink(url) {
  if (!url) return;

  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert('Could not open the project');
  }
}

export default function ProjectsScreen() {

  const { width, height } = useWindowDimensions();

  const isLandscape = width > height;
  const isLargeScreen = width >= 700 || (isLandscape && width >= 600);

  const [search, setSearch] = useState('');

  const filteredProjects = PROJECTS.filter((project) =>
    project.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>

      <CustomHeader title="My Projects" />

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search project..."
          value={search}
          onChangeText={setSearch}
        />

        <TouchableOpacity
          style={styles.clearButton}
          onPress={() => setSearch('')}
        >
          <Text style={styles.clearText}>Clear</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.content,
          isLargeScreen && styles.contentLarge
        ]}
      >

        {filteredProjects.length > 0 ? (

          filteredProjects.map((project) => (

            <TouchableOpacity
              key={project.id}
              style={[
                styles.projectCard,
                isLargeScreen && styles.projectCardLarge
              ]}
              onPress={() => openProjectLink(project.link)}
              activeOpacity={0.8}
            >

              <View style={styles.thumbnailPlaceholder}>
                <Ionicons
                  name={project.icon}
                  size={36}
                  color={COLORS.primaryBlue}
                />
              </View>

              <View style={styles.projectInfo}>

                <View style={styles.titleRow}>
                  <Text style={styles.projectTitle}>
                    {project.title}
                  </Text>

                  <Ionicons
                    name="chevron-forward"
                    size={20}
                    color={COLORS.textSecondary}
                  />
                </View>

                <Text style={styles.projectDescription}>
                  {project.description}
                </Text>

                <View style={styles.tagRow}>
                  {project.tags.map((tag, index) => (
                    <View key={index} style={styles.tagChip}>
                      <Text style={styles.tagText}>{tag}</Text>
                    </View>
                  ))}
                </View>

              </View>

            </TouchableOpacity>

          ))

        ) : (

          <Text style={styles.noResults}>
            No projects found.
          </Text>

        )}

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: COLORS.screenBackground
  },

  searchContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 10
  },

  searchInput: {
    flex: 1,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#CCCCCC'
  },

  clearButton: {
    backgroundColor: COLORS.primaryBlue,
    padding: 12,
    borderRadius: 10,
    justifyContent: 'center'
  },

  clearText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },

  content: {
    padding: 16,
    alignItems: 'center'
  },

  contentLarge: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-start'
  },

  projectCard: {
    width: '100%',
    maxWidth: 520,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 2
  },

  projectCardLarge: {
    width: '48%'
  },

  thumbnailPlaceholder: {
    height: 120,
    backgroundColor: '#EEF2FF',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12
  },

  projectInfo: {
    flex: 1
  },

  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  projectTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textPrimary
  },

  projectDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginVertical: 6
  },

  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 4
  },

  tagChip: {
    backgroundColor: '#EFF6FF',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4
  },

  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primaryBlue
  },

  noResults: {
    textAlign: 'center',
    fontSize: 16,
    color: COLORS.textSecondary,
    marginTop: 30
  }

});
