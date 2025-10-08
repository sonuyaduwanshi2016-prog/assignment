import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { AuthGuard } from '@/components/AuthGuard';
import { CustomButton } from '@/components/ui/CustomButton';
import { CustomCard, InfoCard } from '@/components/ui/CustomCard';
import { Colors } from '@/constants/colors';
import { StringConstants } from '@/constants/StringConstants';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAppSelector } from '@/store';

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const { user } = useAppSelector((state) => state.auth);

  const profileSections = [
    {
      title: 'Personal Information',
      items: [
        { label: 'Username', value: user?.username || 'N/A', icon: 'person-outline' },
        { label: 'Email', value: user?.email || 'N/A', icon: 'mail-outline' },
        { label: 'Member Since', value: 'January 2024', icon: 'calendar-outline' },
      ],
    },
    {
      title: 'Account Settings',
      items: [
        { label: 'Notifications', value: 'Enabled', icon: 'notifications-outline' },
        { label: 'Language', value: 'English', icon: 'language-outline' },
        { label: 'Theme', value: colorScheme === 'dark' ? 'Dark' : 'Light', icon: 'moon-outline' },
      ],
    },
  ];

  const handleEditProfile = () => {
    // Navigate to edit profile screen
    router.push('/dashboard/settings');
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <AuthGuard>
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={handleBack} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color={colors.text} />
            </TouchableOpacity>
            <Text style={[styles.title, { color: colors.text }]}>{StringConstants.PROFILE}</Text>
            <TouchableOpacity onPress={handleEditProfile} style={styles.editButton}>
              <Ionicons name="create-outline" size={24} color={colors.primary} />
            </TouchableOpacity>
          </View>

          {/* Profile Header */}
          <View style={styles.profileHeader}>
            <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
              <Text style={styles.avatarText}>
                {user?.username?.charAt(0).toUpperCase() || 'U'}
              </Text>
            </View>
            <Text style={[styles.userName, { color: colors.text }]}>
              {user?.username || 'User'}
            </Text>
            <Text style={[styles.userEmail, { color: colors.textSecondary }]}>
              {user?.email || 'user@example.com'}
            </Text>
            <CustomButton
              title="Edit Profile"
              onPress={handleEditProfile}
              variant="outline"
              size="medium"
              style={styles.editProfileButton}
            />
          </View>

          {/* Profile Sections */}
          {profileSections.map((section, sectionIndex) => (
            <View key={sectionIndex} style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                {section.title}
              </Text>
              <InfoCard style={styles.sectionCard} padding="none">
                {section.items.map((item, itemIndex) => (
                  <View key={itemIndex}>
                    <View style={styles.profileItem}>
                      <View style={styles.profileItemLeft}>
                        <View style={[styles.profileItemIcon, { backgroundColor: colors.primary + '20' }]}>
                          <Ionicons name={item.icon as any} size={20} color={colors.primary} />
                        </View>
                        <View style={styles.profileItemContent}>
                          <Text style={[styles.profileItemLabel, { color: colors.textSecondary }]}>
                            {item.label}
                          </Text>
                          <Text style={[styles.profileItemValue, { color: colors.text }]}>
                            {item.value}
                          </Text>
                        </View>
                      </View>
                      <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                    </View>
                    {itemIndex < section.items.length - 1 && (
                      <View style={[styles.separator, { backgroundColor: colors.border }]} />
                    )}
                  </View>
                ))}
              </InfoCard>
            </View>
          ))}

          {/* Stats Card */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Activity</Text>
            <View style={styles.statsContainer}>
              <CustomCard style={styles.statCard} padding="medium" variant="elevated">
                <Text style={[styles.statNumber, { color: colors.primary }]}>12</Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Products Viewed</Text>
              </CustomCard>
              <CustomCard style={styles.statCard} padding="medium" variant="elevated">
                <Text style={[styles.statNumber, { color: colors.secondary }]}>5</Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Favorites</Text>
              </CustomCard>
              <CustomCard style={styles.statCard} padding="medium" variant="elevated">
                <Text style={[styles.statNumber, { color: colors.success }]}>3</Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>In Cart</Text>
              </CustomCard>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </AuthGuard>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
  editButton: {
    padding: 8,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 24,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  userEmail: {
    fontSize: 16,
    marginBottom: 24,
  },
  editProfileButton: {
    minWidth: 120,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
    paddingHorizontal: 24,
  },
  sectionCard: {
    marginHorizontal: 24,
  },
  profileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  profileItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  profileItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  profileItemContent: {
    flex: 1,
  },
  profileItemLabel: {
    fontSize: 14,
    marginBottom: 2,
  },
  profileItemValue: {
    fontSize: 16,
    fontWeight: '500',
  },
  separator: {
    height: 1,
    marginLeft: 68,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    gap: 12,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
});
