import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import Toast from 'react-native-toast-message';

import { AuthGuard } from '@/components/AuthGuard';
import { CustomButton } from '@/components/ui/CustomButton';
import { CustomCard } from '@/components/ui/CustomCard';
import { Colors } from '@/constants/colors';
import { StringConstants } from '@/constants/StringConstants';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAppDispatch, useAppSelector } from '@/store';
import { clearSelectedProduct } from '@/store/slices/productSlice';
import { fetchProductById } from '@/store/thunks/productThunks';
import { CommonFunction } from '@/utils/CommonFunction';

const { width } = Dimensions.get('window');

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const productId = parseInt(id || '0');

  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const dispatch = useAppDispatch();
  const { selectedProduct, isLoading, error } = useAppSelector((state) => state.product);
  const [imageFailedToLoad, setImageFailedToLoad] = useState(false);

  useEffect(() => {
    if (productId) {
      dispatch(fetchProductById(productId));
    }

    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [dispatch, productId]);

  useEffect(() => {
    if (error) {
      Toast.show({
        type: 'error',
        text1: StringConstants.ERROR,
        text2: error,
      });
    }
  }, [error]);

  const handleBack = () => {
    router.back();
  };

  const handleAddToCart = () => {
    Toast.show({
      type: 'success',
      text1: StringConstants.SUCCESS,
      text2: 'Product added to cart!',
    });
  };

  const handleAddToFavorites = () => {
    Toast.show({
      type: 'success',
      text1: StringConstants.SUCCESS,
      text2: 'Product added to favorites!',
    });
  };

  if (isLoading) {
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

  if (!selectedProduct) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: colors.textSecondary }]}>
            Product not found
          </Text>
          <CustomButton
            title="Go Back"
            onPress={handleBack}
            variant="primary"
            style={styles.backButton}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <AuthGuard>
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>

          <View style={styles.header}>
            <CustomButton
              title=""
              onPress={handleBack}
              variant="ghost"
              size="small"
              icon={<Ionicons name="arrow-back" size={24} color={colors.text} />}
            />
            <Text style={[styles.headerTitle, { color: colors.text }]}>
              {StringConstants.PRODUCT_DETAILS}
            </Text>
            <View style={styles.placeholder} />
          </View>

  
          <View style={styles.imageContainer}>
            {selectedProduct.image && !imageFailedToLoad ? (
              <Image
                source={{ uri: selectedProduct.image }}
                style={styles.productImage}
                resizeMode="contain"
                onError={() => setImageFailedToLoad(true)}
                accessibilityLabel={selectedProduct.title}
              />
            ) : (
              <View style={[styles.imagePlaceholder, { backgroundColor: colors.surface }]}>
                <Text style={styles.imageEmoji}>📱</Text>
              </View>
            )}
          </View>

          {/* Product Info */}
          <View style={styles.content}>
            <Text style={[styles.productTitle, { color: colors.text }]}>
              {selectedProduct.title}
            </Text>

            <View style={styles.priceContainer}>
              <Text style={[styles.price, { color: colors.primary }]}>
                {CommonFunction.formatPrice(selectedProduct.price)}
              </Text>
              <View style={styles.ratingContainer}>
                <Ionicons name="star" size={16} color="#FFD700" />
                <Text style={[styles.rating, { color: colors.textSecondary }]}>
                  {selectedProduct.rating.rate} ({selectedProduct.rating.count} reviews)
                </Text>
              </View>
            </View>

            <View style={styles.categoryContainer}>
              <Text style={[styles.categoryLabel, { color: colors.textSecondary }]}>
                {StringConstants.CATEGORY}:
              </Text>
              <Text style={[styles.category, { color: colors.primary }]}>
                {selectedProduct.category}
              </Text>
            </View>

            <CustomCard style={styles.descriptionCard} padding="medium">
              <Text style={[styles.descriptionTitle, { color: colors.text }]}>
                {StringConstants.DESCRIPTION}
              </Text>
              <Text style={[styles.description, { color: colors.textSecondary }]}>
                {selectedProduct.description}
              </Text>
            </CustomCard>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <CustomButton
                title={StringConstants.ADD_TO_CART}
                onPress={handleAddToCart}
                variant="primary"
                size="large"
                style={styles.addToCartButton}
                icon={<Ionicons name="cart-outline" size={20} color="#FFFFFF" />}
              />
              <CustomButton
                title={StringConstants.ADD_TO_FAVORITES}
                onPress={handleAddToFavorites}
                variant="outline"
                size="large"
                icon={<Ionicons name="heart-outline" size={20} color={colors.primary} />}
              />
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
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  placeholder: {
    width: 40,
  },
  imageContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  imagePlaceholder: {
    width: width - 40,
    height: 300,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productImage: {
    width: width - 40,
    height: 300,
  },
  imageEmoji: {
    fontSize: 80,
  },
  content: {
    paddingHorizontal: 20,
  },
  productTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    lineHeight: 32,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    fontSize: 14,
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    gap: 8,
  },
  categoryLabel: {
    fontSize: 16,
  },
  category: {
    fontSize: 16,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  descriptionCard: {
    marginBottom: 24,
  },
  descriptionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
  actionButtons: {
    gap: 12,
    marginBottom: 32,
  },
  addToCartButton: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: 16,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  errorText: {
    fontSize: 16,
    marginBottom: 20,
  },
  backButton: {
    minWidth: 120,
  },
});
