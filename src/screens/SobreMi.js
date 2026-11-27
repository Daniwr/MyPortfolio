import React from 'react';
import {
  ActivityIndicator,
  Alert,
  Platform,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions
} from 'react-native';
import CustomHeader from '../components/CustomHeader';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { Asset } from 'expo-asset';
import { File } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

const CV_PDF = require('../components/CV_Doustan_Mireles.pdf');

export default function AboutMeScreen() {
  const [processing, setProcessing] = React.useState(null);

  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 700;

  const handleCvAction = async (action) => {
    setProcessing(action);

    try {
      const asset = Asset.fromModule(CV_PDF);

      if (Platform.OS === 'web') {
        const link = document.createElement('a');
        link.href = asset.uri;

        if (action === 'download') {
          link.download = 'CV_Doustan_Mireles.pdf';
        } else {
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        }

        document.body.appendChild(link);
        link.click();
        link.remove();
        return;
      }

      await asset.downloadAsync();
      if (!asset.localUri) {
        throw new Error('The CV could not be loaded on this device.');
      }

      const file = new File(asset.localUri);
      if (action === 'view') {
        if (!(await File.canPreview(file, { mimeType: 'application/pdf' }))) {
          throw new Error('No PDF viewer is available on this device.');
        }
        await File.preview(file, { title: 'CV - Doustan Mireles', mimeType: 'application/pdf' });
        return;
      }

      if (!(await Sharing.isAvailableAsync())) {
        throw new Error('File sharing is not available on this device.');
      }
      await Sharing.shareAsync(file.uri, {
        dialogTitle: 'Download CV',
        mimeType: 'application/pdf',
        UTI: 'com.adobe.pdf',
      });
    } catch (error) {
      Alert.alert(
        'Unable to open the CV',
        error instanceof Error ? error.message : 'Please try again.'
      );
    } finally {
      setProcessing(null);
    }
  };

  return (
    <View style={styles.container}>
      <CustomHeader title="About Me" />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          isLargeScreen && styles.contentLarge
        ]}
      >
        
        {/* My Profile */}
        <View style={[
          styles.card,
          isLargeScreen && styles.cardLarge
        ]}>
          <View style={styles.cardHeader}>
            <View style={styles.textContainer}>
              <Text style={styles.cardTitle}>My Profile</Text>
              <Text style={styles.cardDescription}>
                I am a Software Engineering student with a strong interest in application development, technological innovation, and problem-solving.
              </Text>
            </View>
            <MaterialCommunityIcons name="laptop" size={48} color={COLORS.primaryBlue} />
          </View>
        </View>

        {/* My Goal */}
        <View style={[
          styles.cardRow,
          isLargeScreen && styles.cardLarge
        ]}>
          <Ionicons name="bullseye" size={36} color={COLORS.primaryBlue} style={styles.iconLeft} />
          <View style={styles.textContainer}>
            <Text style={styles.cardTitle}>My Goal</Text>
            <Text style={styles.cardDescription}>
              To become a software development professional, delivering creative and efficient solutions.
            </Text>
          </View>
        </View>

        {/* Education */}
        <View style={[
          styles.cardRow,
          isLargeScreen && styles.cardLarge
        ]}>
          <Ionicons name="school" size={36} color={COLORS.primaryBlue} style={styles.iconLeft} />
          <View style={styles.textContainer}>
            <Text style={styles.cardTitle}>Education</Text>
            <Text style={styles.subTitle}>Software Engineering</Text>
            <Text style={styles.institution}>UTLD</Text>
            <View style={styles.dateBadge}>
              <Ionicons name="calendar-outline" size={16} color={COLORS.textSecondary} />
              <Text style={styles.dateText}>2023 – Present</Text>
            </View>
          </View>
        </View>

        <View style={[
          styles.cvCard,
          isLargeScreen && styles.cardLarge
        ]}>
          <Text style={styles.cardTitle}>My CV</Text>
          <Text style={styles.cardDescription}>View my resume or download.</Text>
          <TouchableOpacity
            style={styles.cvButton}
            onPress={() => handleCvAction('view')}
            disabled={processing !== null}
            accessibilityRole="button"
            accessibilityLabel="View CV"
            accessibilityState={{ disabled: processing !== null, busy: processing === 'view' }}
          >
            {processing === 'view' ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Ionicons name="document-text-outline" size={20} color="#FFF" />
            )}
            <Text style={styles.cvButtonText}>
              {processing === 'view' ? 'Opening CV...' : 'View CV'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.cvButton, styles.downloadButton]}
            onPress={() => handleCvAction('download')}
            disabled={processing !== null}
            accessibilityRole="button"
            accessibilityLabel="Download CV"
            accessibilityState={{ disabled: processing !== null, busy: processing === 'download' }}
          >
            {processing === 'download' ? (
              <ActivityIndicator color={COLORS.primaryBlue} />
            ) : (
              <Ionicons name="download-outline" size={20} color={COLORS.primaryBlue} />
            )}
            <Text style={[styles.cvButtonText, styles.downloadButtonText]}>
              {processing === 'download' ? 'Preparing CV...' : 'Download CV'}
            </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.screenBackground },
  content: {
    padding: 16,
    width: '100%',
    alignItems: 'center',
  },
  card: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
  },
  cardRow: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    elevation: 2,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  iconLeft: { marginRight: 16, marginTop: 4 },
  textContainer: { flex: 1 },
  cardTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 },
  cardDescription: { fontSize: 14, color: COLORS.textSecondary, lineHeight: 20 },
  subTitle: { fontSize: 15, fontWeight: '600', color: COLORS.textPrimary },
  institution: { fontSize: 14, color: COLORS.textSecondary, marginBottom: 8 },
  dateBadge: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dateText: { fontSize: 13, color: COLORS.textSecondary, fontWeight: '500' },
  cvCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
  },
  cvButton: {
    backgroundColor: COLORS.primaryBlue,
    borderRadius: 12,
    minHeight: 48,
    marginTop: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  cvButtonText: { color: '#FFF', fontSize: 15, fontWeight: '700' },
  downloadButton: {
    backgroundColor: COLORS.cardBackground,
    borderWidth: 1,
    borderColor: COLORS.primaryBlue,
    marginTop: 10,
  },
  downloadButtonText: { color: COLORS.primaryBlue },
    contentLarge: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    maxWidth: 1000,
    width: '100%',
    alignSelf: 'center',
  },

  cardLarge: {
    width: '48%',
  },
});