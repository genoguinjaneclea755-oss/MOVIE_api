import { StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { font } from '../theme/layout';

export const loaderStyles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
  },
  full: {
    flex: 1,
  },
  ring: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 4,
    borderColor: colors.whiteBorder,
    borderTopColor: colors.white,
  },
  text: {
    marginTop: 12,
    fontSize: font.md,
    fontWeight: '700',
    color: colors.white,
  },
});