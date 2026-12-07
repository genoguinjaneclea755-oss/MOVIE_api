import { StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { radius, font } from '../theme/layout';

export const globalStyles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  glass: {
    backgroundColor: colors.whiteGlass,
    borderWidth: 1,
    borderColor: colors.whiteBorder,
    borderRadius: radius.lg,
  },
  shadow: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 8,
  },
  whiteText: {
    color: colors.white,
  },
  pinkText: {
    color: colors.pink600,
  },
  heading: {
    fontSize: font.xl,
    fontWeight: '800',
    color: colors.white,
  },
  body: {
    fontSize: font.md,
    lineHeight: 22,
    color: colors.textMuted,
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
  },
});