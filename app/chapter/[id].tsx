import { useState, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  useWindowDimensions, FlatList, Modal, Pressable, Image, Linking
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSizes, Spacing, BorderRadius, Typography, Shadows } from '../../constants/theme';
import { t } from '../../constants/i18n';
import { getChapterById, Page } from '../../constants/chapters';
import { useBookmarks } from '../../hooks/useBookmarks';
import { useProgress } from '../../hooks/useProgress';
import { StatusBar } from 'expo-status-bar';

// ─── Single Page Component ───
function StoryPage({ page }: { page: Page }) {
  const { width } = useWindowDimensions();
  const isLargeScreen = width > 768;
  const text = page.text;

  return (
    <ScrollView 
      style={{ flex: 1 }} 
      showsVerticalScrollIndicator={false} 
      contentContainerStyle={[styles.pageContent, { justifyContent: isLargeScreen ? 'center' : 'flex-start' }]}
    >
      <View style={[styles.splitLayout, { flexDirection: isLargeScreen ? 'row' : 'column', alignItems: isLargeScreen ? 'center' : 'stretch' }]}>
        
        {/* On Mobile: Image on top */}
        {!isLargeScreen && (
          <View style={[styles.imageContainer, { width: '100%', height: 260, flex: undefined, marginBottom: Spacing.lg }]}>
            <Image source={page.image} style={styles.pageImage} resizeMode="cover" />
          </View>
        )}

        {/* Text Content */}
        <View style={[styles.textContainer, !isLargeScreen && { flex: undefined, width: '100%' }]}>
          {/* Optional Arabic Quote */}
          {page.arabicQuote && (
            <Text style={styles.arabicText}>{page.arabicQuote}</Text>
          )}

          {/* Main Text */}
          <Text style={styles.mainText}>
            {text}
          </Text>

          {/* Source Citation */}
          {page.source && (
            <TouchableOpacity 
              style={styles.sourceBox} 
              activeOpacity={0.7}
              onPress={() => {
                if (page.sourceLink) {
                  Linking.openURL(page.sourceLink);
                }
              }}
            >
              <Ionicons name="book-outline" size={14} color={Colors.primaryDark} />
              <Text style={styles.sourceText}>Source: {page.source}</Text>
              {page.sourceLink && (
                <Ionicons name="open-outline" size={14} color={Colors.textMuted} style={{ marginLeft: 'auto' }} />
              )}
            </TouchableOpacity>
          )}
        </View>

        {/* On Desktop: Image on the right */}
        {isLargeScreen && (
          <View style={styles.imageContainer}>
            <Image source={page.image} style={styles.pageImage} resizeMode="cover" />
          </View>
        )}

      </View>
    </ScrollView>
  );
}

// ─── Main Story Reader ───
export default function ChapterReader() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { width: SCREEN_WIDTH } = useWindowDimensions();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { completeChapter, updatePageProgress } = useProgress();

  const chapter = getChapterById(id);
  const [currentPage, setCurrentPage] = useState(0);
  const [showComplete, setShowComplete] = useState(false);

  // Safe go back handler to prevent GO_BACK error on web reloads
  const handleGoBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  if (!chapter || !chapter.pages || chapter.pages.length === 0) {
    return (
      <View style={styles.container}>
        <SafeAreaView style={styles.emptyReader}>
          <Ionicons name="book-outline" size={64} color={Colors.textMuted} />
          <Text style={styles.emptyTitle}>Siden bygges fortsatt</Text>
          <Text style={styles.emptyDesc}>Kapittelet er ikke lagt inn i koden enda.</Text>
          <TouchableOpacity style={styles.backBtnWrapper} onPress={handleGoBack}>
            <Text style={styles.backBtnText}>Gå tilbake</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </View>
    );
  }

  const totalPages = chapter.pages.length;

  const handlePageChange = (index: number) => {
    setCurrentPage(index);
    updatePageProgress(chapter.id, index + 1);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Header */}
      <SafeAreaView edges={['top']} style={styles.readerHeader}>
        <TouchableOpacity onPress={handleGoBack} style={styles.headerBtn}>
          <Ionicons name="close" size={26} color={Colors.textDark} />
        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerChapterNum}>CHAPTER {chapter.chapterNumber}</Text>
          <Text style={styles.headerTitle} numberOfLines={1}>{chapter.title}</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity onPress={() => toggleBookmark(chapter.id)} style={styles.headerBtn}>
            <Ionicons
              name={isBookmarked(chapter.id) ? 'bookmark' : 'bookmark-outline'}
              size={24}
              color={Colors.primary}
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* Page Content Renderer */}
      <View style={{ flex: 1 }}>
        <StoryPage 
          key={`page-${chapter.id}-${currentPage}`} 
          page={chapter.pages[currentPage]} 
        />
      </View>

      {/* Bottom Progress Bar & Navigation */}
      <SafeAreaView edges={['bottom']} style={styles.bottomBar}>
        <View style={{ flexDirection: 'row', alignItems: 'center', width: '100%', justifyContent: 'space-between', paddingHorizontal: Spacing.sm }}>
          
          {/* Previous Button */}
          <TouchableOpacity 
            disabled={currentPage === 0}
            onPress={() => handlePageChange(Math.max(0, currentPage - 1))} 
            style={[styles.navButton, { opacity: currentPage === 0 ? 0.3 : 1 }]}
          >
            <Ionicons name="chevron-back" size={28} color={Colors.primaryDark} />
          </TouchableOpacity>

          {/* Progress Indicator */}
          <View style={{ flex: 1, paddingHorizontal: Spacing.md }}>
            <View style={styles.progressBarContainer}>
              <View 
                style={[styles.progressBarFill, { width: `${((currentPage + 1) / totalPages) * 100}%` }]} 
              />
            </View>
            <Text style={[styles.pageIndicatorText, { textAlign: 'center' }]}>
              Side {currentPage + 1} av {totalPages}
            </Text>
          </View>

          {/* Next or Complete Button */}
          {currentPage === totalPages - 1 ? (
            <TouchableOpacity 
              onPress={() => {
                completeChapter(chapter.id);
                setShowComplete(true);
              }}
              style={[styles.navButton, { backgroundColor: Colors.primary, width: 'auto', paddingHorizontal: 16, borderRadius: BorderRadius.md }]}
            >
              <Text style={{ fontFamily: Typography.fontFamily.semibold, color: '#FFF' }}>Fullfør</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity 
              onPress={() => handlePageChange(Math.min(totalPages - 1, currentPage + 1))}
              style={styles.navButton}
            >
              <Ionicons name="chevron-forward" size={28} color={Colors.primaryDark} />
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>

      {/* Completion Modal */}
      <Modal visible={showComplete} transparent animationType="fade">
        <Pressable style={styles.completeOverlay} onPress={() => setShowComplete(false)}>
          <View style={styles.completeModal}>
            <Ionicons name="trophy-outline" size={64} color={Colors.primary} style={{ marginBottom: 16 }} />
            <Text style={styles.completeTitle}>Chapter Completed!</Text>
            <Text style={styles.completeSubtitle}>You've finished "{chapter.title}"</Text>
            
            <View style={styles.xpCard}>
              <Text style={styles.xpText}>+50 XP Earned</Text>
            </View>

            <TouchableOpacity
              style={styles.completeBtn}
              onPress={() => {
                setShowComplete(false);
                handleGoBack();
              }}
            >
              <Text style={styles.completeBtnText}>Continue Journey</Text>
              <Ionicons name="arrow-forward" size={18} color="#FFF" />
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background, // Match home screen background
  },
  
  // Header
  readerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
    backgroundColor: Colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerBtn: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
  },
  headerChapterNum: {
    fontSize: 10,
    color: Colors.textMuted,
    fontFamily: Typography.fontFamily.bold,
    letterSpacing: 1,
    marginBottom: 2,
  },
  headerTitle: {
    fontSize: 16,
    color: Colors.textDark,
    fontFamily: Typography.fontFamily.serif,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  levelToggle: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#EAE1D3', // Matches progress bar empty slot color
    borderRadius: BorderRadius.full,
  },
  levelText: {
    fontSize: 12,
    color: Colors.primaryDark,
    fontFamily: Typography.fontFamily.bold,
  },

  // Page Content
  pageContent: {
    padding: Spacing.lg,
    paddingBottom: Spacing.xxl,
    flexGrow: 1,
  },
  splitLayout: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xl,
  },
  textContainer: {
    flex: 1,
    backgroundColor: Colors.cardBg,
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    ...Shadows.sm,
  },
  imageContainer: {
    flex: 1.2, // Give image slightly more priority or keep 1
    aspectRatio: 1, // Square for anime images
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.md,
    backgroundColor: Colors.border, // placeholder
  },
  pageImage: {
    width: '100%',
    height: '100%',
  },
  arabicText: {
    fontSize: 24,
    color: Colors.primaryDark,
    textAlign: 'center',
    marginBottom: Spacing.lg,
    fontFamily: Typography.fontFamily.serif,
    lineHeight: 38,
  },
  mainText: {
    fontSize: 16,
    color: Colors.textDark,
    fontFamily: Typography.fontFamily.regular,
    lineHeight: 26,
  },
  mainTextBarn: {
    fontSize: 18,
    lineHeight: 28,
  },
  sourceBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: Spacing.xl,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  sourceText: {
    fontSize: 11,
    color: Colors.textMuted,
    fontFamily: Typography.fontFamily.medium,
  },

  // Bottom Navigation & Progress
  bottomBar: {
    paddingVertical: Spacing.md,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  navButton: {
    padding: Spacing.sm,
    backgroundColor: 'rgba(218, 165, 32, 0.15)', // Light gold
    borderRadius: BorderRadius.full,
  },
  progressBarContainer: {
    width: '100%',
    height: 6,
    backgroundColor: '#EAE1D3',
    borderRadius: 3,
    marginBottom: 8,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  pageIndicatorText: {
    fontSize: 11,
    color: Colors.textMuted,
    fontFamily: Typography.fontFamily.medium,
  },

  // Complete Modal
  completeOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  completeModal: {
    backgroundColor: Colors.cardBg,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    width: '100%',
    maxWidth: 340,
    ...Shadows.md,
  },
  completeTitle: {
    fontSize: 24,
    color: Colors.textDark,
    fontFamily: Typography.fontFamily.serif,
    marginBottom: 4,
  },
  completeSubtitle: {
    fontSize: 14,
    color: Colors.textMuted,
    fontFamily: Typography.fontFamily.medium,
    marginBottom: Spacing.xl,
  },
  xpCard: {
    backgroundColor: 'rgba(218, 165, 32, 0.1)', // Light gold tint
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.primary,
    marginBottom: Spacing.xl,
  },
  xpText: {
    fontSize: 18,
    color: Colors.primaryDark,
    fontFamily: Typography.fontFamily.bold,
  },
  completeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: 14,
    borderRadius: BorderRadius.full,
    width: '100%',
    justifyContent: 'center',
    ...Shadows.md,
  },
  completeBtnText: {
    fontSize: 16,
    color: '#FFF',
    fontFamily: Typography.fontFamily.bold,
  },

  // Empty State
  emptyReader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  emptyTitle: {
    fontSize: 20,
    fontFamily: Typography.fontFamily.serif,
    color: Colors.textDark,
    marginTop: Spacing.md,
    marginBottom: 4,
  },
  emptyDesc: {
    fontSize: 14,
    color: Colors.textMuted,
    fontFamily: Typography.fontFamily.regular,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  backBtnWrapper: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: BorderRadius.full,
  },
  backBtnText: {
    color: Colors.primaryDark,
    fontFamily: Typography.fontFamily.bold,
  },
});
