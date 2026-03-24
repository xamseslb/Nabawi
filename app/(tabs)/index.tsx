import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, ImageBackground, Dimensions } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSizes, Spacing, BorderRadius, Shadows, Typography } from '../../constants/theme';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

const STORIES = [
  { 
    id: 'ch1-why', 
    title: 'THE PURPOSE OF SEERAH', 
    desc: 'Witness the breathtaking narrative of divine guidance applied to the complexities of the human experience.', 
    image: require('../../assets/chapters/anime/anime_seerah_intro_book_1773848895373.png'),
    category: 'Introduction'
  },
  { 
    id: 'ch2-tribes', 
    title: 'ARABIA & THE TRIBES', 
    desc: 'Discover the unforgiving deserts, resilient ancestors, and shifting empires that forged the Arabian tribes.', 
    image: require('../../assets/chapters/anime/anime_arabia_map_1773849373619.png'),
    category: 'Geography'
  },
  { 
    id: 'ch3-jahiliyyah', 
    title: 'THE ERA OF IGNORANCE', 
    desc: 'Discover the pre-Islamic society: the introduction of Hubal, superstitions, tribal warfare, and extreme bedouin ethics.', 
    image: require('../../assets/chapters/anime/anime_hubal_idol_1774287764872.png'),
    category: 'Society'
  },
  { 
    id: 'ch4-lineage', 
    title: 'LINEAGE & FAMILY', 
    desc: 'Discover the noble roots of the Prophet (ﷺ), the legacy of Hashim, and the rediscovery of the lost Zamzam well.', 
    image: require('../../assets/chapters/anime/anime_golden_family_tree_1774385629921.png'),
    category: 'Ancestry'
  },
  { 
    id: '1', 
    title: 'THE YEAR OF THE ELEPHANT', 
    desc: 'The year the elephant army marched toward Mecca, and the miracle that saved the sacred Kaaba.', 
    image: require('../../assets/chapters/ch01/photo_elephant_army_1773770211836.png'),
    category: 'Category'
  },
  { 
    id: '2', 
    title: 'BIRTH OF THE PROPHET (ﷺ)', 
    desc: 'Ancient Mecca witnesses the birth of Muhammad (ﷺ), bringing light to the world.', 
    image: require('../../assets/chapters/ch01/photo_blessed_birth_1773770226883.png'),
    category: 'Category'
  },
  { 
    id: '3', 
    title: 'YOUTH IN MECCA', 
    desc: 'Growing up under the care of his grandfather Abdul Muttalib and his uncle Abu Talib.', 
    image: require('../../assets/chapters/ch01/photo_youth_mecca_1773770243074.png'),
    category: 'Category'
  },
  { 
    id: '4', 
    title: 'REVELATION AT HIRA', 
    desc: 'Cave Hira, at Hira has revelation from Jibril.', 
    image: require('../../assets/chapters/ch01/photo_revelation_hira_1773770258879.png'),
    category: 'Category'
  },
];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Hero Header with Mosque Background Image */}
        <ImageBackground 
          source={require('../../assets/images/mosque_header_bg.png')} 
          style={[styles.heroHeader, { paddingTop: insets.top + Spacing.lg }]}
          imageStyle={styles.heroHeaderImg}
        >
          {/* Logo Title Section */}
          <View style={styles.titleContainer}>
            <Text style={styles.mainTitle}>NABAWĪ</Text>
            <Text style={styles.subTitle}>Islamic History & Stories</Text>
          </View>
          
          <View style={styles.spacer} />
          
          {/* Exact Progress Widget from Mockup */}
          <View style={styles.progressWidget}>
            <View style={styles.progressSegmentsRow}>
              <View style={styles.progressPercentPill}>
                <Text style={styles.progressPercentText}>10%</Text>
              </View>
              <View style={styles.progressIcon}>
                <Ionicons name="book" size={16} color={Colors.primaryDark} />
              </View>
            </View>
            <Text style={styles.journeyText}>JOURNEY STATUS: THE EARLY YEARS (10% COMPLETED)</Text>
          </View>
        </ImageBackground>

        {/* Story Grid Section */}
        <View style={styles.gridContainer}>
          {STORIES.map((story, index) => (
            <TouchableOpacity 
              key={story.id} 
              style={styles.card} 
              activeOpacity={0.9}
              onPress={() => router.push(`/chapter/${story.id}`)}
            >
              
              {/* Card Image */}
              <View style={styles.cardImageContainer}>
                <Image source={story.image} style={styles.cardImage} resizeMode="cover" />
              </View>

              {/* Card Content (White background) */}
              <View style={styles.cardContent}>
                
                {/* Title and Bookmark row */}
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle} numberOfLines={2}>{story.title}</Text>
                  <Ionicons 
                    name={index === 1 ? 'star' : 'bookmark'} 
                    size={16} 
                    color={Colors.primary} 
                    style={styles.bookmarkIcon} 
                  />
                </View>
                
                {/* Description */}
                <Text style={styles.cardDesc} numberOfLines={4}>
                  {story.desc}
                </Text>
                
                {/* Footer row */}
                <View style={styles.cardFooter}>
                  <Text style={styles.readMore}>Read More</Text>
                  <View style={styles.categoryRow}>
                    <Ionicons name="time-outline" size={12} color={Colors.textMuted} />
                    <Text style={styles.categoryText}>{story.category}</Text>
                  </View>
                </View>
                
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: Spacing.xl }} />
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
    height: 380, // Taller to show the background illustration
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  heroHeaderImg: {
    resizeMode: 'cover',
  },
  titleContainer: {
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  mainTitle: {
    fontSize: 48,
    color: '#382b20',
    letterSpacing: 2,
    fontFamily: Typography.fontFamily.serif,
  },
  subTitle: {
    fontSize: 14,
    color: '#4a3b2c',
    fontFamily: Typography.fontFamily.medium,
    marginTop: -4,
    letterSpacing: 0.5,
  },
  spacer: {
    flex: 1,
  },
  
  // Custom Progress Widget matching Mockup
  progressWidget: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    width: '90%',
    borderRadius: BorderRadius.xl,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    marginBottom: 20, // Sit nicely at the bottom of the header
    ...Shadows.md,
  },
  progressSegmentsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  progressPercentPill: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  progressPercentText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '700',
  },
  progressSegment: {
    flex: 1,
    height: 12,
    backgroundColor: '#EAE1D3', // Light beige for empty slots
    borderRadius: 6,
    marginHorizontal: 3,
  },
  progressIcon: {
    marginLeft: 4,
  },
  journeyText: {
    fontSize: 10,
    color: Colors.textMuted,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  // Grid
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.md,
    gap: Spacing.md,
    justifyContent: 'space-between',
    marginTop: -10, // Slight overlap
  },
  card: {
    width: '47.5%', // 2 columns
    backgroundColor: Colors.cardBg,
    borderRadius: BorderRadius.md,
    ...Shadows.sm,
    marginBottom: Spacing.sm,
    overflow: 'hidden',
  },
  cardImageContainer: {
    height: 110,
    width: '100%',
    backgroundColor: Colors.border,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardContent: {
    padding: 12,
    flex: 1,
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  cardTitle: {
    flex: 1,
    fontSize: 12,
    color: Colors.textDark,
    marginRight: 6,
    fontFamily: Typography.fontFamily.serif,
    lineHeight: 16,
  },
  bookmarkIcon: {
    marginTop: 0,
  },
  cardDesc: {
    fontSize: 10,
    color: Colors.textMuted,
    lineHeight: 14,
    fontFamily: Typography.fontFamily.regular,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  readMore: {
    fontSize: 10,
    color: Colors.primaryDark,
    fontFamily: Typography.fontFamily.bold,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  categoryText: {
    fontSize: 9,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.textMuted,
  },
});
