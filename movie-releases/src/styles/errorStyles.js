import { StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { spacing, font, radius } from '../theme/layout';

export const errorStyles = StyleSheet.create({
  wrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
  },
  emoji: {
    fontSize: 56,
    marginBottom: spacing.md,
  },
  title: {
    fontSize: font.xl,
    fontWeight: '800',
    color: colors.white,
    textAlign: 'center',
  },
  message: {
    marginTop: 6,
    fontSize: font.md,
    color: colors.whiteSoft,
    textAlign: 'center',
  },
  button: {
    marginTop: spacing.xl,
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
  },
  buttonText: {
    fontSize: font.md,
    fontWeight: '800',
    color: colors.pink600,
  },
});