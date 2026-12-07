import { StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { spacing, font, radius } from '../theme/layout';

export const detailStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.pink50,
  },
  backdropWrap: {
    width: '100%',
    height: 320,
    backgroundColor: colors.pink400,
  },
  backdrop: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  backButton: {
    position: 'absolute',
    left: spacing.lg,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  backIcon: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.pink600,
  },
  sheet: {
    marginTop: -40,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: 48,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    backgroundColor: colors.pink50,
  },
  title: {
    fontSize: font.xxl,
    fontWeight: '900',
    color: colors.text,
    letterSpacing: -0.5,
  },
  tagline: {
    marginTop: 4,
    fontSize: font.md,
    fontStyle: 'italic',
    color: colors.pink500,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  ratingPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.pink500,
  },
  ratingText: {
    fontSize: font.sm,
    fontWeight: '800',
    color: colors.white,
  },
  metaText: {
    marginRight: spacing.md,
    fontSize: font.sm,
    fontWeight: '600',
    color: colors.textMuted,
  },
  genres: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  sectionTitle: {
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
    fontSize: font.lg,
    fontWeight: '800',
    color: colors.pink700,
  },
  overview: {
    fontSize: font.md,
    lineHeight: 24,
    color: colors.textMuted,
  },
  castRow: {
    paddingRight: spacing.xl,
  },
  castItem: {
    width: 84,
    marginRight: spacing.md,
    alignItems: 'center',
  },
  castImage: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: colors.white,
    backgroundColor: colors.pink200,
  },
  castFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  castName: {
    marginTop: 6,
    fontSize: font.xs,
    fontWeight: '700',
    textAlign: 'center',
    color: colors.text,
  },
  castRole: {
    fontSize: 10,
    textAlign: 'center',
    color: colors.textMuted,
  },
});