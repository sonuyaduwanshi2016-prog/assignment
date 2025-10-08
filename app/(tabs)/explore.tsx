import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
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

// Define navigation types
type RootStackParamList = {
  '(tabs)': undefined;
  '(drawer)': undefined;
  'product/[id]': { id: string };
};

type NavigationProp = StackNavigationProp<RootStackParamList>;

export default function ExploreScreen() {
  const navigation = useNavigation<NavigationProp>();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const { user } = useAppSelector((state) => state.auth);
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
        navigation.navigate('(tabs)');
        break;
      case 'User Profile':
        navigation.navigate('(drawer)');
        break;
      case 'Search & Filter':
        navigation.navigate('(tabs)');
        break;
      case 'Favorites':
        // For now, navigate to home tab where users can see products
        navigation.navigate('(tabs)');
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
                {user?.username?.charAt(0).toUpperCase() || 'U'}
              </Text>
            </View>
            <View style={styles.userDetails}>
              <Text style={[styles.userName, { color: colors.text }]}>
                {user?.username || 'User'}
              </Text>
              <Text style={[styles.userEmail, { color: colors.textSecondary }]}>
                {user?.email || 'user@example.com'}
              </Text>
            </View>
          </View>
        </InfoCard>

        {/* Features Grid */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Features</Text>
          <View style={styles.featuresGrid}>
            {features.map((feature, index) => (
              <CustomCard
                key={index}
                onPress={() => handleFeaturePress(feature.title)}
                style={styles.featureCard}
                padding="medium"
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
            ))}
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <CustomButton
              title="Browse Products"
              onPress={() => navigation.navigate('(tabs)')}
              variant="primary"
              size="large"
              icon={<Ionicons name="storefront-outline" size={20} color="#FFFFFF" />}
              style={styles.actionButton}
            />
            <CustomButton
              title="View Profile"
              onPress={() => navigation.navigate('(drawer)')}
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
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 20,
    paddingHorizontal: 24,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    gap: 16,
  },
  featureCard: {
    width: '47%',
    marginBottom: 0,
    alignItems: 'center',
    textAlign: 'center',
  },
  featureIconContainer: {
    alignItems: 'center',
    marginBottom: 16,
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
    marginBottom: 8,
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