// componentStyles.ts - Centralized styles for reusable components

import { Dimensions, StyleSheet } from 'react-native';
import { Colors, Radius, Shadows, Spacing, Typography } from './theme';

const { width } = Dimensions.get('window');
// For a 2-column grid, width minus padding minus gap, divided by 2
const CARD_WIDTH = (width - Spacing.screenH * 2 - Spacing.md) / 2;

export const componentStyles = StyleSheet.create({
  // --- ProductCard.tsx styling ---
  productCard: {
    width: CARD_WIDTH,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    marginBottom: Spacing.md,
    ...Shadows.sm, // very soft default shadow
  },
  cardImageContainer: {
    height: CARD_WIDTH, // square image container
    width: '100%',
    backgroundColor: Colors.primaryFaded,
    borderTopLeftRadius: Radius.sm,
    borderTopRightRadius: Radius.sm,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    // padding: Spacing.sm,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  badgeNew: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    backgroundColor: Colors.accent,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.round,
    zIndex: 1,
  },
  badgeNewText: {
    color: Colors.surface,
    ...Typography.small,
  },
  cardInfo: {
    padding: Spacing.sm,
  },
  cardCategory: {
    color: Colors.primary,
    ...Typography.small,
    marginBottom: 4,
  },
  cardName: {
    color: Colors.text,
    ...Typography.subhead,
    marginBottom: 4,
  },
  cardBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  cardPrice: {
    color: Colors.text,
    ...Typography.h3,
  },
  addButton: {
    backgroundColor: Colors.primary,
    width: 32,
    height: 32,
    borderRadius: Radius.round,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // --- CategoryPill.tsx styling ---
  pill: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md - 2,
    borderRadius: Radius.round,
    marginRight: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  pillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
    ...Shadows.lg, // soft teal shadow for the active pill
  },
  pillText: {
    color: Colors.textSecondary,
    ...Typography.caption,
  },
  pillTextActive: {
    color: Colors.surface,
    fontWeight: '700',
  },

  // --- CartItem.tsx styling ---
  cartItemLayout: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.sm,
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  cartThumbnail: {
    width: 80,
    height: 80,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryFaded,
  },
  cartItemDetails: {
    flex: 1,
    marginLeft: Spacing.md,
    justifyContent: 'space-between',
    paddingVertical: Spacing.xs,
  },
  cartItemName: {
    color: Colors.text,
    ...Typography.subhead,
  },
  cartItemPrice: {
    color: Colors.primary,
    ...Typography.subhead,
  },
  cartQuantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  qtyButton: {
    width: 28,
    height: 28,
    borderRadius: Radius.round,
    backgroundColor: Colors.primaryFaded,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    marginHorizontal: Spacing.md,
    color: Colors.text,
    ...Typography.subhead,
  },
  removeBtn: {
    alignSelf: 'center',
    padding: Spacing.sm,
  },
});
