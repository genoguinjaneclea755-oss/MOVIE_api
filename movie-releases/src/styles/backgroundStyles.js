import { StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export const backgroundStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.pink500,
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    flex: 1,
  },
  bubble: {
    position: 'absolute',
    backgroundColor: colors.whiteGlass,
    borderWidth: 1,
    borderColor: colors.whiteBorder,
  },
  bubbleLarge: {
    width: 220,
    height: 220,
    borderRadius: 110,
    top: -40,
    right: -70,
  },
  bubbleMedium: {
    width: 140,
    height: 140,
    borderRadius: 70,
    top: '38%',
    left: -50,
  },
  bubbleSmall: {
    width: 80,
    height: 80,
    borderRadius: 40,
    bottom: 120,
    right: 30,
  },
});