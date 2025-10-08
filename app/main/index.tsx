import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated, {
  Extrapolate,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming
} from 'react-native-reanimated';

import { CustomButton } from '@/components/ui/CustomButton';
import { ProductCard } from '@/components/ui/CustomCard';
import { Colors } from '@/constants/colors';
import { StringConstants } from '@/constants/StringConstants';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAppDispatch, useAppSelector } from '@/store';
import { Product, setSearchQuery } from '@/store/slices/productSlice';
import { fetchProducts } from '@/store/thunks/productThunks';
import { CommonFunction } from '@/utils/CommonFunction';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isNavigationReady, setIsNavigationReady] = useState(false);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());
  const [isSearching, setIsSearching] = useState(false);

  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, isGuest } = useAppSelector((state) => state.auth);
  const productState = useAppSelector((state) => state.product) as any;
  const { products, featuredProducts, isLoading, searchQuery, filteredProducts } = productState;

  useEffect(() => {
    // Set navigation as ready after a short delay
    const readyTimer = setTimeout(() => {
      setIsNavigationReady(true);
    }, 500);

    return () => clearTimeout(readyTimer);
  }, []);

  // Removed redirect logic - guests can now access the main app

  // Animation values
  const scrollY = useSharedValue(0);
  const greetingOpacity = useSharedValue(1);
  const greetingTranslateY = useSharedValue(0);
  const greetingScale = useSharedValue(1);
  const searchBarOpacity = useSharedValue(0);
  const searchBarTranslateY = useSharedValue(-20);
  const isGreetingVisible = useSharedValue(true);
  const scrollBarOpacity = useSharedValue(1);
  const lastScrollY = useSharedValue(0);
  const scrollBarThumbPosition = useSharedValue(0);
  const contentHeight = useSharedValue(0);
  const scrollViewHeight = useSharedValue(0);

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  // Entrance animation for greeting
  useEffect(() => {
    if (isNavigationReady) {
      // Initial state - greeting starts invisible and scaled down
      greetingOpacity.value = 0;
      greetingTranslateY.value = 30;
      greetingScale.value = 0.8;
      
      // Animate greeting entrance with staggered timing
      setTimeout(() => {
        greetingOpacity.value = withSpring(1, { damping: 12, stiffness: 120 });
        greetingTranslateY.value = withSpring(0, { damping: 12, stiffness: 120 });
        greetingScale.value = withSpring(1, { damping: 12, stiffness: 120 });
      }, 200);
    }
  }, [isNavigationReady]);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await dispatch(fetchProducts()).unwrap();
    } catch (error) {
      CommonFunction.printError('Failed to refresh products', error);
    } finally {
      setRefreshing(false);
    }
  };

  const handleScroll = (event: any) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const contentHeight = event.nativeEvent.contentSize.height;
    const scrollViewHeight = event.nativeEvent.layoutMeasurement.height;
    const scrollDirection = offsetY > lastScrollY.value ? 'down' : 'up';
    
    scrollY.value = offsetY;
    lastScrollY.value = offsetY;

    // Calculate scroll bar thumb position
    const maxScroll = contentHeight - scrollViewHeight;
    const scrollPercentage = maxScroll > 0 ? offsetY / maxScroll : 0;
    const thumbMaxPosition = scrollViewHeight - 100 - 40; // Account for top/bottom margins and thumb height
    scrollBarThumbPosition.value = scrollPercentage * thumbMaxPosition;

    // Scroll bar animation based on scroll direction
    if (scrollDirection === 'down') {
      // Hide scroll bar when scrolling down
      scrollBarOpacity.value = withTiming(0, { duration: 200 });
    } else {
      // Show scroll bar when scrolling up
      scrollBarOpacity.value = withTiming(1, { duration: 200 });
    }

    // Smooth interpolation for scroll-based animations
    const scrollThreshold = 80;

    // Only animate if user is not actively searching
    if (!isSearching) {
      // Animate greeting out and search bar in based on scroll ONLY
      if (offsetY > scrollThreshold && isGreetingVisible.value) {
        isGreetingVisible.value = false;
        
        // Animate greeting out
        greetingOpacity.value = withTiming(0, { duration: 400 });
        greetingTranslateY.value = withTiming(-60, { duration: 400 });
        greetingScale.value = withTiming(0.8, { duration: 400 });
        
        // Animate search bar in
        searchBarOpacity.value = withSpring(1, { damping: 15, stiffness: 100 });
        searchBarTranslateY.value = withSpring(0, { damping: 15, stiffness: 100 });
        
      } else if (offsetY <= scrollThreshold && !isGreetingVisible.value) {
        isGreetingVisible.value = true;
        
        // Animate greeting in
        greetingOpacity.value = withSpring(1, { damping: 15, stiffness: 100 });
        greetingTranslateY.value = withSpring(0, { damping: 15, stiffness: 100 });
        greetingScale.value = withSpring(1, { damping: 15, stiffness: 100 });
        
        // Animate search bar out
        searchBarOpacity.value = withTiming(0, { duration: 300 });
        searchBarTranslateY.value = withTiming(-20, { duration: 300 });
      }
    }
  };

  const handleSearch = (text: string) => {
    setSearchText(text);
    dispatch(setSearchQuery(text));
    setIsSearching(text.length > 0);
  };

  const handleSearchFocus = () => {
    setIsSearching(true);
  };

  const handleSearchBlur = () => {
    setIsSearching(searchText.length > 0);
  };

  const handleClearSearch = () => {
    setSearchText('');
    dispatch(setSearchQuery(''));
    setIsSearching(false);
  };

  const handleProductPress = (productId: number) => {
    router.push(`/product/${productId}`);
  };

  const handleImageError = (productId: number) => {
    setImageErrors(prev => new Set(prev).add(productId));
  };

  const greetingStyle = useAnimatedStyle(() => {
    return {
      opacity: greetingOpacity.value,
      transform: [
        { translateY: greetingTranslateY.value },
        { scale: greetingScale.value }
      ],
    };
  });

  const searchBarStyle = useAnimatedStyle(() => {
    return {
      opacity: searchBarOpacity.value,
      transform: [{ translateY: searchBarTranslateY.value }],
    };
  });

  const headerStyle = useAnimatedStyle(() => {
    const headerOpacity = interpolate(
      scrollY.value,
      [0, 80],
      [0, 1],
      Extrapolate.CLAMP
    );
    
    return {
      opacity: headerOpacity,
    };
  });

  const scrollBarStyle = useAnimatedStyle(() => {
    return {
      opacity: scrollBarOpacity.value,
    };
  });

  const scrollBarThumbStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: scrollBarThumbPosition.value }],
    };
  });


  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return StringConstants.GOOD_MORNING;
    if (hour < 17) return StringConstants.GOOD_AFTERNOON;
    return StringConstants.GOOD_EVENING;
  };

  // Show loading screen while navigation is not ready
  if (!isNavigationReady) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.loadingContainer}>
          <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
            {StringConstants.LOADING}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Animated Header with Search Bar */}
      <Animated.View style={[styles.animatedHeader, headerStyle]}>
        <View style={[styles.headerSearchBar, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="search" size={20} color={colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder={StringConstants.SEARCH_PRODUCTS}
            placeholderTextColor={colors.textSecondary}
            value={searchText}
            onChangeText={handleSearch}
            onFocus={handleSearchFocus}
            onBlur={handleSearchBlur}
          />
          {searchText.length > 0 && (
            <CustomButton
              title=""
              onPress={handleClearSearch}
              variant="ghost"
              size="small"
              icon={<Ionicons name="close" size={16} color={colors.textSecondary} />}
            />
          )}
        </View>
      </Animated.View>

      {/* Animated Search Bar that appears on scroll */}
      <Animated.View style={[styles.floatingSearchContainer, searchBarStyle]}>
        <View style={[styles.floatingSearchBar, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="search" size={20} color={colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder={StringConstants.SEARCH_PRODUCTS}
            placeholderTextColor={colors.textSecondary}
            value={searchText}
            onChangeText={handleSearch}
            onFocus={handleSearchFocus}
            onBlur={handleSearchBlur}
          />
          {searchText.length > 0 && (
            <CustomButton
              title=""
              onPress={handleClearSearch}
              variant="ghost"
              size="small"
              icon={<Ionicons name="close" size={16} color={colors.textSecondary} />}
            />
          )}
        </View>
      </Animated.View>

      <ScrollView
        style={styles.scrollView}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting Section */}
        <Animated.View style={[styles.greetingContainer, greetingStyle]}>
          <View style={styles.greetingContent}>
            <Text style={[styles.greeting, { color: colors.text }]}>
              {isAuthenticated 
                ? `${getGreeting()}, ${user?.username || 'User'}! 👋`
                : `${getGreeting()}, Guest! 👋`
              }
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              {isAuthenticated 
                ? 'Discover amazing products'
                : 'Browse products as a guest - Sign up for full features!'
              }
            </Text>
          </View>
          
          {/* Decorative elements */}
          <View style={styles.greetingDecorations}>
            <View style={[styles.decorationDot, { backgroundColor: colors.primary + '20' }]} />
            <View style={[styles.decorationDot, { backgroundColor: colors.secondary + '20' }]} />
            <View style={[styles.decorationDot, { backgroundColor: colors.primary + '20' }]} />
          </View>
        </Animated.View>

        {/* Guest Mode Banner */}
        {!isAuthenticated && (
          <View style={[styles.guestBanner, { backgroundColor: colors.primary + '10', borderColor: colors.primary + '30' }]}>
            <View style={styles.guestBannerContent}>
              <Ionicons name="person-add" size={24} color={colors.primary} />
              <View style={styles.guestBannerText}>
                <Text style={[styles.guestBannerTitle, { color: colors.primary }]}>
                  Get Full Access!
                </Text>
                <Text style={[styles.guestBannerSubtitle, { color: colors.textSecondary }]}>
                  Sign up to save favorites, track orders, and more
                </Text>
              </View>
            </View>
            <CustomButton
              title="Sign Up"
              onPress={() => router.push('/authentication/register')}
              variant="primary"
              size="small"
              style={styles.guestBannerButton}
            />
          </View>
        )}

        {/* Featured Products */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Featured Products</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {featuredProducts.map((product: Product) => (
              <ProductCard
                key={product.id}
                onPress={() => handleProductPress(product.id)}
                style={styles.productCard}
                padding="small"
              >
                <View style={styles.productImageContainer}>
                  {imageErrors.has(product.id) ? (
                    <Text style={styles.productImagePlaceholder}>📱</Text>
                  ) : (
                    <Image
                      source={{ uri: product.image }}
                      style={styles.productImage}
                      contentFit="cover"
                      onError={() => handleImageError(product.id)}
                      transition={200}
                    />
                  )}
                </View>
                <Text style={[styles.productTitle, { color: colors.text }]} numberOfLines={2}>
                  {CommonFunction.truncateText(product.title, 30)}
                </Text>
                <Text style={[styles.productPrice, { color: colors.primary }]}>
                  {CommonFunction.formatPrice(product.price)}
                </Text>
                <View style={styles.ratingContainer}>
                  <Ionicons name="star" size={12} color="#FFD700" />
                  <Text style={[styles.rating, { color: colors.textSecondary }]}>
                    {product.rating.rate} ({product.rating.count})
                  </Text>
                </View>
              </ProductCard>
            ))}
          </ScrollView>
        </View>

        {/* All Products */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {searchQuery ? `Search Results (${filteredProducts.length})` : 'All Products'}
          </Text>
          {isLoading && products.length === 0 ? (
            <View style={styles.loadingContainer}>
              <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
                {StringConstants.LOADING}
              </Text>
            </View>
          ) : filteredProducts.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                {StringConstants.NO_RESULTS}
              </Text>
            </View>
          ) : (
            <View style={styles.productsGrid}>
              {filteredProducts.map((product: Product) => (
                <ProductCard
                  key={product.id}
                  onPress={() => handleProductPress(product.id)}
                  style={styles.gridProductCard}
                  padding="small"
                >
                  <View style={styles.productImageContainer}>
                    {imageErrors.has(product.id) ? (
                      <Text style={styles.productImagePlaceholder}>📦</Text>
                    ) : (
                      <Image
                        source={{ uri: product.image }}
                        style={styles.productImage}
                        contentFit="cover"
                        onError={() => handleImageError(product.id)}
                        transition={200}
                      />
                    )}
                  </View>
                  <Text style={[styles.productTitle, { color: colors.text }]} numberOfLines={2}>
                    {CommonFunction.truncateText(product.title, 25)}
                  </Text>
                  <Text style={[styles.productPrice, { color: colors.primary }]}>
                    {CommonFunction.formatPrice(product.price)}
                  </Text>
                  <View style={styles.ratingContainer}>
                    <Ionicons name="star" size={12} color="#FFD700" />
                    <Text style={[styles.rating, { color: colors.textSecondary }]}>
                      {product.rating.rate}
                    </Text>
                  </View>
                </ProductCard>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Custom Animated Scroll Bar */}
      <Animated.View style={[styles.customScrollBar, scrollBarStyle]}>
        <View style={[styles.scrollBarTrack, { backgroundColor: colors.border + '30' }]}>
          <Animated.View style={[styles.scrollBarThumb, { backgroundColor: colors.textSecondary + '60' }, scrollBarThumbStyle]} />
        </View>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  animatedHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 10,
    backgroundColor: 'transparent',
  },
  headerSearchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 12,
  },
  floatingSearchContainer: {
    position: 'absolute',
    top: 50,
    left: 16,
    right: 16,
    zIndex: 999,
  },
  floatingSearchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  scrollView: {
    flex: 1,
  },
  greetingContainer: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 40,
    position: 'relative',
  },
  greetingContent: {
    alignItems: 'center',
  },
  greeting: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 24,
  },
  greetingDecorations: {
    position: 'absolute',
    top: 20,
    right: 20,
    flexDirection: 'row',
    gap: 8,
  },
  decorationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    paddingHorizontal: 24,
  },
  horizontalScroll: {
    paddingLeft: 24,
  },
  productCard: {
    width: 200,
    marginRight: 16,
  },
  gridProductCard: {
    width: (width - 64) / 2,
    marginBottom: 16,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  productImageContainer: {
    height: 120,
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  productImagePlaceholder: {
    fontSize: 32,
  },
  productTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    lineHeight: 18,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    fontSize: 12,
  },
  loadingContainer: {
    padding: 40,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
  },
  guestBanner: {
    marginHorizontal: 24,
    marginBottom: 24,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  guestBannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  guestBannerText: {
    marginLeft: 12,
    flex: 1,
  },
  guestBannerTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  guestBannerSubtitle: {
    fontSize: 14,
  },
  guestBannerButton: {
    marginLeft: 12,
  },
  customScrollBar: {
    position: 'absolute',
    right: 8,
    top: 100,
    bottom: 100,
    width: 4,
    zIndex: 1000,
  },
  scrollBarTrack: {
    flex: 1,
    borderRadius: 2,
    width: 4,
  },
  scrollBarThumb: {
    width: 4,
    borderRadius: 2,
    height: 40,
    position: 'absolute',
    top: 0,
  },
});