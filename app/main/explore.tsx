import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';

import { CustomButton } from '@/components/ui/CustomButton';
import { CustomCard, InfoCard } from '@/components/ui/CustomCard';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAppSelector } from '@/store';

export default function ExploreScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const { products } = useAppSelector((state) => state.product);

  const features = [
    {
      title: 'Product Catalog',
      description: 'Browse through our extensive collection of products',
      icon: 'storefront-outline',
      count: products.length,
    },
    {
      title: 'Search & Filter',
      description: 'Find exactly what you\'re looking for with our smart search',
      icon: 'search-outline',
      count: null,
    },
    {
      title: 'User Profile',
      description: 'Manage your account and preferences',
      icon: 'person-outline',
      count: null,
    },
    {
      title: 'Favorites',
      description: 'Save your favorite products for later',
      icon: 'heart-outline',
      count: null,
    },
  ];

  const handleFeaturePress = (feature: string) => {
    switch (feature) {
      case 'Product Catalog':
        router.push('/main');
        break;
      case 'User Profile':
        if (isAuthenticated) {
          router.push('/dashboard/profile');
        } else {
          router.push('/authentication/login');
        }
        break;
      case 'Search & Filter':
        router.push('/main');
        break;
      case 'Favorites':
        if (isAuthenticated) {
          router.push('/main');
        } else {
          router.push('/authentication/login');
        }
        break;
      default:
        break;
    }
  };


  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Explore</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Discover all the features of our app
          </Text>
        </View>

        {/* User Info Card */}
        <InfoCard style={styles.userCard} padding="medium">
          <View style={styles.userInfo}>
            <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
              <Text style={styles.avatarText}>
                {isAuthenticated 
                  ? (user?.username?.charAt(0).toUpperCase() || 'U')
                  : 'G'
                }
              </Text>
            </View>
            <View style={styles.userDetails}>
              <Text style={[styles.userName, { color: colors.text }]}>
                {isAuthenticated ? (user?.username || 'User') : 'Guest User'}
              </Text>
              <Text style={[styles.userEmail, { color: colors.textSecondary }]}>
                {isAuthenticated 
                  ? (user?.email || 'user@example.com')
                  : 'Sign up to get full access'
                }
              </Text>
            </View>
          </View>
          {!isAuthenticated && (
            <CustomButton
              title="Sign Up Now"
              onPress={() => router.push('/authentication/register')}
              variant="primary"
              size="small"
              style={styles.signUpButton}
            />
          )}
        </InfoCard>

 
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Features</Text>
          <View style={styles.featuresContainer}>
            <View style={styles.featuresGrid}>
              {features.map((feature, index) => (
                <View key={index} style={styles.featureCardWrapper}>
                  <CustomCard
                    onPress={() => handleFeaturePress(feature.title)}
                    style={styles.featureCard}
                    padding="small"
                    variant="elevated"
                  >
                    <View style={styles.featureIconContainer}>
                      <View style={[styles.featureIcon, { backgroundColor: colors.primary + '15' }]}>
                        <Ionicons name={feature.icon as any} size={28} color={colors.primary} />
                        {feature.count !== null && (
                          <View style={[styles.countBadge, { backgroundColor: colors.primary }]}>
                            <Text style={styles.countText}>{feature.count}</Text>
                          </View>
                        )}
                      </View>
                    </View>
                    <Text style={[styles.featureTitle, { color: colors.text }]}>
                      {feature.title}
                    </Text>
                    <Text style={[styles.featureDescription, { color: colors.textSecondary }]}>
                      {feature.description}
                    </Text>
                  </CustomCard>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <CustomButton
              title="Browse Products"
              onPress={() => router.push('/main')}
              variant="primary"
              size="large"
              icon={<Ionicons name="storefront-outline" size={20} color="#FFFFFF" />}
              style={styles.actionButton}
            />
            <CustomButton
              title={isAuthenticated ? "View Profile" : "Sign Up"}
              onPress={() => isAuthenticated ? router.push('/dashboard/profile') : router.push('/authentication/register')}
              variant="outline"
              size="large"
              icon={<Ionicons name="person-outline" size={20} color={colors.primary} />}
              style={styles.actionButton}
            />
          </View>
        </View>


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
    marginTop: 20,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
  },
  userCard: {
    marginHorizontal: 24,
    marginBottom: 32,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
  },
  signUpButton: {
    marginTop: 16,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 20,
    paddingHorizontal: 24,
  },
  featuresContainer: {
    paddingHorizontal: 12,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureCardWrapper: {
    width: '45%',
    marginBottom: 16,
  },
  featureCard: {
    width: '100%',
    alignItems: 'center',
    textAlign: 'center',
  },
  featureIconContainer: {
    alignItems: 'center',
    marginBottom: 12,
    position: 'relative',
  },
  featureIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  countBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 10,
    minWidth: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
    textAlign: 'center',
  },
  featureDescription: {
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
    opacity: 0.8,
  },
  quickActions: {
    paddingHorizontal: 24,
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
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  appInfoText: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  techStack: {
    marginTop: 8,
  },
  techStackTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  techItems: {
    gap: 4,
  },
  techItem: {
    fontSize: 14,
  },
});