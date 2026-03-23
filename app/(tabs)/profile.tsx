import { View, Text, ScrollView, TouchableOpacity, Switch, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/theme';
import { t } from '../../constants/i18n';
import { useProgress, BADGES } from '../../hooks/useProgress';
import { useReadingLevel } from '../../hooks/useReadingLevel';

export default function ProfileScreen() {
  const { progress } = useProgress();
  const { level, toggleLevel } = useReadingLevel();

  const xpForNextLevel = 500;
  const xpInCurrentLevel = progress.xp % xpForNextLevel;
  const xpProgress = xpInCurrentLevel / xpForNextLevel;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={32} color={Colors.primary} />
          </View>
          <Text style={styles.headerTitle}>{t('profile.title')}</Text>
          <Text style={styles.levelText}>{t('xp.level')} {progress.level}</Text>
        </View>

        {/* XP Progress */}
        <View style={styles.xpCard}>
          <View style={styles.xpHeader}>
            <Text style={styles.xpLabel}>{t('xp.earned')}</Text>
            <Text style={styles.xpValue}>{progress.xp} XP</Text>
          </View>
          <View style={styles.xpBarBg}>
            <View style={[styles.xpBar, { width: `${xpProgress * 100}%` }]} />
          </View>
          <Text style={styles.xpNext}>
            {xpForNextLevel - xpInCurrentLevel} XP til nivå {progress.level + 1}
          </Text>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{progress.completedChapters.length}</Text>
            <Text style={styles.statLabel}>{t('profile.chaptersRead')}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{progress.currentStreak}</Text>
            <Text style={styles.statLabel}>{t('profile.streak')}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{progress.badges.length}</Text>
            <Text style={styles.statLabel}>{t('profile.badges')}</Text>
          </View>
        </View>

        {/* Badges */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('profile.badges')}</Text>
          <View style={styles.badgeGrid}>
            {BADGES.map((badge) => {
              const earned = progress.badges.includes(badge.id);
              return (
                <View key={badge.id} style={[styles.badge, !earned && styles.badgeLocked]}>
                  <Text style={styles.badgeIcon}>{badge.icon}</Text>
                  <Text style={[styles.badgeTitle, !earned && styles.badgeTitleLocked]}>
                    {badge.title}
                  </Text>
                  <Text style={styles.badgeDesc} numberOfLines={2}>{badge.description}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('profile.settings')}</Text>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Ionicons name="book-outline" size={20} color={Colors.primary} />
              <Text style={styles.settingLabel}>{t('profile.readingLevel')}</Text>
            </View>
            <View style={styles.readingToggle}>
              <Text style={[styles.toggleLabel, level === 'barn' && styles.toggleActive]}>
                {t('reader.barn')}
              </Text>
              <Switch
                value={level === 'voksen'}
                onValueChange={toggleLevel}
                trackColor={{ false: Colors.border, true: Colors.primary + '60' }}
                thumbColor={level === 'voksen' ? Colors.primary : Colors.textMuted}
              />
              <Text style={[styles.toggleLabel, level === 'voksen' && styles.toggleActive]}>
                {t('reader.voksen')}
              </Text>
            </View>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Ionicons name="globe-outline" size={20} color={Colors.primary} />
              <Text style={styles.settingLabel}>{t('profile.language')}</Text>
            </View>
            <Text style={styles.settingValue}>Norsk</Text>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Ionicons name="notifications-outline" size={20} color={Colors.primary} />
              <Text style={styles.settingLabel}>{t('profile.notifications')}</Text>
            </View>
            <Switch
              value={false}
              trackColor={{ false: Colors.border, true: Colors.primary + '60' }}
              thumbColor={Colors.textMuted}
            />
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    alignItems: 'center',
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.cardBg,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.primary,
    marginBottom: Spacing.md,
  },
  headerTitle: {
    fontSize: FontSizes.h2,
    fontWeight: '700',
    color: Colors.textLight,
  },
  levelText: {
    fontSize: FontSizes.caption,
    color: Colors.primary,
    fontWeight: '600',
    marginTop: 4,
  },
  // XP Card
  xpCard: {
    marginHorizontal: Spacing.lg,
    backgroundColor: Colors.cardBg,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.primary + '20',
  },
  xpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  xpLabel: {
    fontSize: 13,
    color: Colors.textMuted,
    fontWeight: '500',
  },
  xpValue: {
    fontSize: 15,
    color: Colors.primary,
    fontWeight: '700',
  },
  xpBarBg: {
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  xpBar: {
    height: 8,
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },
  xpNext: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  // Stats
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.cardBg,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 4,
    textAlign: 'center',
  },
  // Badges
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes.h3,
    fontWeight: '600',
    color: Colors.textLight,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  badgeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  badge: {
    width: '30%',
    backgroundColor: Colors.cardBg,
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primary + '30',
  },
  badgeLocked: {
    opacity: 0.4,
    borderColor: Colors.border,
  },
  badgeIcon: {
    fontSize: 28,
    marginBottom: 4,
  },
  badgeTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.primary,
    textAlign: 'center',
  },
  badgeTitleLocked: {
    color: Colors.textMuted,
  },
  badgeDesc: {
    fontSize: 9,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 2,
  },
  // Settings
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  settingLabel: {
    fontSize: 15,
    color: Colors.textLight,
  },
  settingValue: {
    fontSize: 14,
    color: Colors.textMuted,
  },
  readingToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  toggleLabel: {
    fontSize: 13,
    color: Colors.textMuted,
    fontWeight: '500',
  },
  toggleActive: {
    color: Colors.primary,
  },
});
