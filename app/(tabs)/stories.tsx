import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, ImageBackground } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSizes, Spacing, BorderRadius, Shadows, Typography } from '../../constants/theme';
import { StatusBar } from 'expo-status-bar';

const ERAS = [
  { 
    id: '1', 
    title: 'Rise of Islam', 
    dates: '570–632 CE', 
    unlocked: true, 
    image: require('../../assets/chapters/ch01/photo_revelation_hira_1773770258879.png') 
  },
  { 
    id: '2', 
    title: 'Rashidun Caliphate', 
    dates: '632–661 CE', 
    unlocked: true, 
    image: require('../../assets/images/eras/photo_era_rashidun_1773771094089.png') 
  },
  { 
    id: '3', 
    title: 'Umayyad Dynasty', 
    dates: '661–750 CE', 
    unlocked: false, 
    badge: 'Coming Soon', 
    image: require('../../assets/images/eras/photo_era_umayyad_1773771110699.png') 
  },
  { 
    id: '4', 
    title: 'Abbasid Golden Age', 
    dates: '750–1258 CE', 
    unlocked: false, 
    badge: 'Coming Soon', 
    image: require('../../assets/images/eras/photo_era_abbasid_1773771125495.png') 
  },
  { 
    id: '5', 
    title: 'Al-Andalus', 
    dates: '711–1492 CE', 
    unlocked: false, 
    badge: 'Coming Soon', 
    image: require('../../assets/images/eras/photo_era_alandalus_1773771142787.png') 
  },
  { 
    id: '6', 
    title: 'Mongol Invasions', 
    dates: '1219–1312 CE', 
    unlocked: false, 
    badge: 'Coming Soon', 
    image: require('../../assets/images/eras/photo_era_mongol_1773771161783.png') 
  },
];

export default function ErasScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Header - Shorter version of the Home header */}
        <ImageBackground 
          source={require('../../assets/images/mosque_header_bg.png')} 
          style={[styles.heroHeader, { paddingTop: insets.top + Spacing.lg }]}
          imageStyle={styles.heroHeaderImg}
        >
          <View style={styles.titleContainer}>
            <Text style={styles.mainTitle}>Historical Eras</Text>
            <Text style={styles.subTitle}>Begin your journey through time</Text>
          </View>
        </ImageBackground>

        {/* Grid Container */}
        <View style={styles.gridContainer}>
          {ERAS.map((era) => (
            <TouchableOpacity 
              key={era.id} 
              style={styles.card} 
              activeOpacity={0.9}
              disabled={!era.unlocked}
            >
              {/* Card Image */}
              <View style={styles.cardImageContainer}>
                <Image source={era.image} style={styles.cardImage} resizeMode="cover" />
                
                {/* Locked Dark Overlay */}
                {!era.unlocked && <View style={styles.lockedImageOverlay} />}
                
                {/* Badges Overlay */}
                {!era.unlocked && (
                  <View style={styles.badgeContainer}>
                    <Ionicons name="lock-closed" size={12} color="#FFF" />
                    <Text style={styles.badgeText}>{era.badge}</Text>
                  </View>
                )}
              </View>

              {/* Card Content (White background) */}
              <View style={[styles.cardContent, !era.unlocked && styles.cardContentLocked]}>
                <View>
                  <Text style={styles.cardTitle} numberOfLines={2}>{era.title}</Text>
                  <Text style={styles.cardDates}>{era.dates}</Text>
                </View>
                
                {era.unlocked ? (
                  <View style={styles.enterButton}>
                    <Text style={styles.enterButtonText}>Explore Era</Text>
                    <Ionicons name="arrow-forward" size={14} color={Colors.primaryDark} />
                  </View>
                ) : (
                  <View style={styles.enterButtonLocked}>
                    <Text style={styles.enterButtonTextLocked}>Locked</Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: Spacing.xxl,
  },
  
  // Hero Header
  heroHeader: {
    width: '100%',
    height: 240, // Shorter than home screen
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: Spacing.xl, // Space before grid
  },
  heroHeaderImg: {
    resizeMode: 'cover',
  },
  titleContainer: {
    alignItems: 'center',
    marginTop: Spacing.xl,
  },
  mainTitle: {
    fontSize: 32,
    color: '#382b20',
    fontFamily: Typography.fontFamily.serif,
    letterSpacing: 1,
  },
  subTitle: {
    fontSize: 14,
    color: '#4a3b2c',
    fontFamily: Typography.fontFamily.medium,
    marginTop: 4,
  },

  // Grid
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.md,
    gap: Spacing.md,
    justifyContent: 'space-between',
  },
  card: {
    width: '47.5%',
    backgroundColor: Colors.cardBg,
    borderRadius: BorderRadius.md,
    ...Shadows.sm,
    marginBottom: Spacing.sm,
    overflow: 'hidden',
  },
  cardImageContainer: {
    height: 120, // Slightly taller for emphasis
    width: '100%',
    backgroundColor: Colors.border,
    justifyContent: 'center',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  lockedImageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  badgeContainer: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 10,
    fontFamily: Typography.fontFamily.bold,
    letterSpacing: 0.5,
  },
  
  // Card Text Details
  cardContent: {
    padding: 12,
    flex: 1,
    justifyContent: 'space-between',
    minHeight: 110,
  },
  cardContentLocked: {
    opacity: 0.7, // Gray out text slightly
  },
  cardTitle: {
    fontSize: 13,
    color: Colors.textDark,
    fontFamily: Typography.fontFamily.serif,
    lineHeight: 16,
    marginBottom: 4,
  },
  cardDates: {
    fontSize: 11,
    color: Colors.textMuted,
    fontFamily: Typography.fontFamily.medium,
  },
  
  // Action Buttons
  enterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
    paddingTop: 8,
  },
  enterButtonText: {
    fontSize: 11,
    color: Colors.primaryDark,
    fontFamily: Typography.fontFamily.bold,
    letterSpacing: 0.5,
  },
  enterButtonLocked: {
    marginTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
    paddingTop: 8,
    alignItems: 'flex-start',
  },
  enterButtonTextLocked: {
    fontSize: 11,
    color: Colors.textMuted,
    fontFamily: Typography.fontFamily.medium,
  },
});
