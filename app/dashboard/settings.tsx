import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Toast from 'react-native-toast-message';

import { CustomButton } from '@/components/ui/CustomButton';
import { InfoCard } from '@/components/ui/CustomCard';
import { Colors } from '@/constants/colors';
import { StringConstants } from '@/constants/StringConstants';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAppSelector } from '@/store';

export default function SettingsScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [locationEnabled, setLocationEnabled] = useState(false);

  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const { user } = useAppSelector((state) => state.auth);

  const settingsSections = [
    {
      title: 'Preferences',
      items: [
        {
          label: 'Notifications',
          description: 'Receive push notifications',
          icon: 'notifications-outline',
          type: 'switch',
          value: notificationsEnabled,
          onToggle: setNotificationsEnabled,
        },
        {
          label: 'Dark Mode',
          description: 'Use dark theme',
          icon: 'moon-outline',
          type: 'switch',
          value: darkModeEnabled,
          onToggle: setDarkModeEnabled,
        },
        {
          label: 'Location Services',
          description: 'Allow location access',
          icon: 'location-outline',
          type: 'switch',
          value: locationEnabled,
          onToggle: setLocationEnabled,
        },
      ],
    },
    {
      title: 'Account',
      items: [
        {
          label: 'Change Password',
          description: 'Update your password',
          icon: 'lock-closed-outline',
          type: 'action',
          onPress: () => Toast.show({ type: 'info', text1: 'Feature coming soon!' }),
        },
        {
          label: 'Privacy Settings',
          description: 'Manage your privacy',
          icon: 'shield-outline',
          type: 'action',
          onPress: () => Toast.show({ type: 'info', text1: 'Feature coming soon!' }),
        },
        {
          label: 'Data Export',
          description: 'Download your data',
          icon: 'download-outline',
          type: 'action',
          onPress: () => Toast.show({ type: 'info', text1: 'Feature coming soon!' }),
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          label: 'Help Center',
          description: 'Get help and support',
          icon: 'help-circle-outline',
          type: 'action',
          onPress: () => Toast.show({ type: 'info', text1: 'Feature coming soon!' }),
        },
        {
          label: 'Contact Us',
          description: 'Reach out to our team',
          icon: 'mail-outline',
          type: 'action',
          onPress: () => Toast.show({ type: 'info', text1: 'Feature coming soon!' }),
        },
        {
          label: 'Report a Bug',
          description: 'Report issues you found',
          icon: 'bug-outline',
          type: 'action',
          onPress: () => Toast.show({ type: 'info', text1: 'Feature coming soon!' }),
        },
      ],
    },
  ];

  const handleBack = () => {
    router.back();
  };

  const handleSaveSettings = () => {
    Toast.show({
      type: 'success',
      text1: StringConstants.SUCCESS,
      text2: 'Settings saved successfully!',
    });
  };

  const handleResetSettings = () => {
    setNotificationsEnabled(true);
    setDarkModeEnabled(false);
    setLocationEnabled(false);
    Toast.show({
      type: 'success',
      text1: StringConstants.SUCCESS,
      text2: 'Settings reset to defaults!',
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: colors.text }]}>{StringConstants.SETTINGS}</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Settings Sections */}
        {settingsSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              {section.title}
            </Text>
            <InfoCard style={styles.sectionCard} padding="none">
              {section.items.map((item, itemIndex) => (
                <View key={itemIndex}>
                  <View style={styles.settingItem}>
                    <View style={styles.settingItemLeft}>
                      <View style={[styles.settingItemIcon, { backgroundColor: colors.primary + '20' }]}>
                        <Ionicons name={item.icon as any} size={20} color={colors.primary} />
                      </View>
                      <View style={styles.settingItemContent}>
                        <Text style={[styles.settingItemLabel, { color: colors.text }]}>
                          {item.label}
                        </Text>
                        <Text style={[styles.settingItemDescription, { color: colors.textSecondary }]}>
                          {item.description}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.settingItemRight}>
                      {item.type === 'switch' ? (
                        <Switch
                          value={(item as any).value}
                          onValueChange={(item as any).onToggle}
                          trackColor={{ false: colors.border, true: colors.primary + '40' }}
                          thumbColor={(item as any).value ? colors.primary : colors.textSecondary}
                        />
                      ) : (
                        <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                      )}
                    </View>
                  </View>
                  {itemIndex < section.items.length - 1 && (
                    <View style={[styles.separator, { backgroundColor: colors.border }]} />
                  )}
                </View>
              ))}
            </InfoCard>
          </View>
        ))}

        {/* Action Buttons */}
        <View style={styles.actionSection}>
          <CustomButton
            title="Save Settings"
            onPress={handleSaveSettings}
            variant="primary"
            size="large"
            style={styles.actionButton}
            icon={<Ionicons name="checkmark-outline" size={20} color="#FFFFFF" />}
          />
          <CustomButton
            title="Reset to Defaults"
            onPress={handleResetSettings}
            variant="outline"
            size="large"
            style={styles.actionButton}
            icon={<Ionicons name="refresh-outline" size={20} color={colors.primary} />}
          />
        </View>

        {/* App Info */}
        <InfoCard style={styles.appInfoCard} padding="medium">
          <Text style={[styles.appInfoTitle, { color: colors.text }]}>App Information</Text>
          <View style={styles.appInfoItem}>
            <Text style={[styles.appInfoLabel, { color: colors.textSecondary }]}>Version</Text>
            <Text style={[styles.appInfoValue, { color: colors.text }]}>1.0.0</Text>
          </View>
          <View style={styles.appInfoItem}>
            <Text style={[styles.appInfoLabel, { color: colors.textSecondary }]}>Build</Text>
            <Text style={[styles.appInfoValue, { color: colors.text }]}>2024.01.15</Text>
          </View>
          <View style={styles.appInfoItem}>
            <Text style={[styles.appInfoLabel, { color: colors.textSecondary }]}>User ID</Text>
            <Text style={[styles.appInfoValue, { color: colors.text }]}>{user?.id || 'N/A'}</Text>
          </View>
        </InfoCard>
      </ScrollView>
    </SafeAreaView>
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
  placeholder: {
    width: 40,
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
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  settingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  settingItemContent: {
    flex: 1,
  },
  settingItemLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  settingItemDescription: {
    fontSize: 14,
  },
  settingItemRight: {
    marginLeft: 12,
  },
  separator: {
    height: 1,
    marginLeft: 68,
  },
  actionSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
    gap: 12,
  },
  actionButton: {
    width: '100%',
  },
  appInfoCard: {
    marginHorizontal: 24,
    marginBottom: 32,
  },
  appInfoTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  appInfoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  appInfoLabel: {
    fontSize: 14,
  },
  appInfoValue: {
    fontSize: 14,
    fontWeight: '500',
  },
});
