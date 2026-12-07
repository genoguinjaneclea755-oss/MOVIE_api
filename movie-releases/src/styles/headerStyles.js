import { StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { spacing, font, radius } from '../theme/layout';

export const headerStyles = StyleSheet.create({
  wrap: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badge: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeIcon: {
    fontSize: 22,
  },
  livePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.whiteGlass,
    borderWidth: 1,
    borderColor: colors.whiteBorder,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.white,
    marginRight: 6,
  },
  liveText: {
    color: colors.white,
    fontSize: font.xs,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  title: {
    marginTop: spacing.lg,
    fontSize: font.hero,
    fontWeight: '900',
    color: colors.white,
    letterSpacing: -1,
  },
  subtitle: {
    marginTop: 4,
    fontSize: font.md,
    color: colors.whiteSoft,
  },
});