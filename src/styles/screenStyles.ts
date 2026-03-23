// screenStyles.ts - Consolidated screen styles for cleaner file structure

import { StyleSheet } from 'react-native';
import { Colors, Radius, Shadows, Spacing, Typography } from './theme';

export const screenStyles = StyleSheet.create({
  // --- Common ---
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: 100, // accommodate bottom tab
  },

  // --- Home Screen ---
  headerBlurred: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.screenH,
    paddingTop: Spacing.xxl + 20, // safe area padding
    paddingBottom: Spacing.md,
    zIndex: 10,
    borderBottomLeftRadius: Radius.xl,
    borderBottomRightRadius: Radius.xl,
    overflow: 'hidden', // to keep the gradient/blur inside the rounded corners
  },
  headerSpacer: {
    height: 184, // Approximate height of the absolute header to push scroll content down
  },
  headerGreeting: {
    color: Colors.primaryFaded,
    ...Typography.body,
  },
  headerTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  headerTitle: {
    color: Colors.surface,
    ...Typography.h1,
  },
  avatarPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: Radius.round,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    height: 48,
    marginTop: Spacing.lg,
  },
  searchInput: {
    flex: 1,
    marginLeft: Spacing.sm,
    color: Colors.text,
    ...Typography.body,
  },
  section: {
    marginTop: Spacing.xl,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.screenH,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    color: Colors.text,
    ...Typography.h2,
  },
  seeAllText: {
    color: Colors.primary,
    ...Typography.subhead,
  },
  horizontalListPad: {
    paddingHorizontal: Spacing.screenH,
  },

  // Promotional Banner Carousel
  carouselContainer: {
    marginTop: Spacing.lg * 2,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  dot: {
    height: 8,
    borderRadius: Radius.round,
    marginHorizontal: Spacing.xs,
  },
  activeDot: {
    width: 24,
    backgroundColor: Colors.primary,
  },
  inactiveDot: {
    width: 8,
    backgroundColor: Colors.border,
  },
  bannerContainer: {
    marginHorizontal: Spacing.screenH,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    position: 'relative',
    ...Shadows.md,
    height: 160,
  },
  bannerBackgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.35)', // Dark overlay for text readability
  },
  bannerContent: {
    padding: Spacing.lg,
    paddingRight: '30%',
    height: '100%',
    justifyContent: 'center',
  },
  bannerBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.sm,
    alignSelf: 'flex-start',
    marginBottom: Spacing.sm,
  },
  bannerBadgeText: {
    color: Colors.surface,
    ...Typography.small,
  },
  bannerTitle: {
    color: Colors.surface,
    ...Typography.h2,
    marginBottom: Spacing.xs,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  bannerDesc: {
    color: Colors.surface,
    ...Typography.caption,
    opacity: 0.95,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },

  // --- Product List Screen ---
  productGrid: {
    paddingHorizontal: Spacing.screenH,
    paddingTop: Spacing.lg,
    paddingBottom: 100, // accommodate bottom tab
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  filterContainer: {
    paddingVertical: Spacing.md,
    // borderBottomWidth: 0,
    // borderBottomColor: Colors.border,
    // backgroundColor: Colors.surface,
  },

  // --- Product Detail Screen ---
  detailImageContainer: {
    width: '100%',
    height: 400,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: Radius.xl,
    borderBottomRightRadius: Radius.xl,
    ...Shadows.sm,
  },
  detailImage: {
    width: '100%',
    height: '100%',
  },
  detailContent: {
    padding: Spacing.lg,
  },
  detailCategoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  detailRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailName: {
    color: Colors.text,
    ...Typography.h1,
    marginBottom: Spacing.xs,
  },
  detailPrice: {
    color: Colors.primary,
    ...Typography.h2,
    marginBottom: Spacing.lg,
  },
  detailDescTitle: {
    color: Colors.text,
    ...Typography.h3,
    marginBottom: Spacing.sm,
  },
  detailDescText: {
    color: Colors.textSecondary,
    ...Typography.body,
    lineHeight: 24,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl + 10, // safe area
    flexDirection: 'row',
    alignItems: 'center',
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    ...Shadows.lg,
    marginBottom: 40
  },
  bottomPriceCol: {
    flex: 1,
  },
  bottomPriceLabel: {
    color: Colors.textSecondary,
    ...Typography.caption,
  },
  bottomPriceValue: {
    color: Colors.text,
    ...Typography.h2,
  },
  addToCartLarge: {
    flex: 2,
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    borderRadius: Radius.lg,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.md,
  },
  addToCartLargeText: {
    color: Colors.surface,
    ...Typography.subhead,
    marginLeft: Spacing.sm,
  },

  // --- Cart & Checkout Pages ---
  simpleHeader: {
    paddingHorizontal: Spacing.screenH,
    paddingTop: Spacing.xxl + 20,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  simpleHeaderTitle: {
    color: Colors.text,
    ...Typography.h2,
  },
  cartList: {
    padding: Spacing.screenH,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  emptyStateTitle: {
    color: Colors.text,
    ...Typography.h2,
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  emptyStateDesc: {
    color: Colors.textSecondary,
    ...Typography.body,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  emptyStateBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: Radius.round,
  },
  checkoutForm: {
    padding: Spacing.screenH,
  },
  formInput: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    height: 52,
    ...Typography.body,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  summaryCard: {
    backgroundColor: Colors.surface,
    padding: Spacing.lg,
    borderRadius: Radius.lg,
    marginTop: Spacing.md,
    ...Shadows.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  summaryText: {
    color: Colors.textSecondary,
    ...Typography.body,
  },
  summaryValue: {
    color: Colors.text,
    ...Typography.subhead,
  },
  summaryTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: Spacing.md,
    marginTop: Spacing.xs,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  summaryTotalText: {
    color: Colors.text,
    ...Typography.h3,
  },
  summaryTotalValue: {
    color: Colors.primary,
    ...Typography.h2,
  },
});
