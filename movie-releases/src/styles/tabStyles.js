import { StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { spacing, font, radius } from '../theme/layout';

export const tabStyles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    marginHorizontal: spacing.xl,
    marginBottom: spacing.lg,
    padding: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.whiteGlass,
    borderWidth: 1,
    borderColor: colors.whiteBorder,
  },
  indicator: {
    position: 'absolute',
    top: 4,
    left: 4,
    bottom: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: font.md,
    fontWeight: '700',
    color: colors.white,
  },
  labelActive: {
    color: colors.pink600,
  },
});