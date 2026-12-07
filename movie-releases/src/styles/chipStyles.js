import { StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { font, radius } from '../theme/layout';

export const chipStyles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginRight: 8,
    marginBottom: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.pink100,
    borderWidth: 1,
    borderColor: colors.pink300,
  },
  text: {
    fontSize: font.sm,
    fontWeight: '700',
    color: colors.pink700,
  },
});