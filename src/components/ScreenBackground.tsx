import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';

// Violet glow at the top that fades into the background colour.
// Put it as the first child of a screen.
export default function ScreenBackground() {
  const { colors } = useTheme();

  return (
    <LinearGradient
      colors={[colors.glow, colors.background]}
      locations={[0, 0.55]}
      style={StyleSheet.absoluteFill}
    />
  );
}
