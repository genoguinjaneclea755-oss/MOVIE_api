import { StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { spacing, font, radius } from '../theme/layout';

export const cardStyles = StyleSheet.create({
  wrap: {
    marginHorizontal: spacing.xl,
    marginBottom: spacing.lg,
  },
  card: {
    flexDirection: 'row',
    padding: spacing.md,
    borderRadius: radius.xl,
    backgroundColor: colors.white,
  },
  posterWrap: {
    width: 100,
    height: 150,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.pink100,
  },
  poster: {
    width: '100%',
    height: '100%',
  },
  posterFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  posterFallbackText: {
    fontSize: 32,
  },
  ratingBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.pink500,
  },
  ratingText: {
    color: colors.white,
    fontSize: font.xs,
    fontWeight: '800',
  },
  info: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  title: {
    fontSize: font.lg,
    fontWeight: '800',
    color: colors.text,
  },
  date: {
    marginTop: 2,
    fontSize: font.sm,
    fontWeight: '600',
    color: colors.pink500,
  },
  overview: {
    marginTop: 6,
    fontSize: font.sm,
    lineHeight: 18,
    color: colors.textMuted,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  more: {
    fontSize: font.sm,
    fontWeight: '700',
    color: colors.pink600,
  },
  arrow: {
    marginLeft: 6,
    fontSize: font.md,
    fontWeight: '800',
    color: colors.pink600,
  },
});