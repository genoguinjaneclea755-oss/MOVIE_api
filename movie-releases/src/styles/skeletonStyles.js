import { StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { spacing, radius } from '../theme/layout';

export const skeletonStyles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    marginHorizontal: spacing.xl,
    marginBottom: spacing.lg,
    padding: spacing.md,
    borderRadius: radius.xl,
    backgroundColor: colors.whiteSoft,
  },
  poster: {
    width: 100,
    height: 150,
    borderRadius: radius.lg,
    backgroundColor: colors.pink200,
  },
  lines: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'center',
  },
  line: {
    height: 14,
    marginBottom: 10,
    borderRadius: 7,
    backgroundColor: colors.pink200,
  },
  lineWide: {
    width: '90%',
  },
  lineMedium: {
    width: '60%',
  },
  lineShort: {
    width: '35%',
  },
});