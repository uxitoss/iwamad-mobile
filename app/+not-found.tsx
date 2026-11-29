import { StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import type { Colors } from '../src/theme';
import { useTheme } from '../src/context/ThemeContext';
import ScreenBackground from '../src/components/ScreenBackground';

export default function NotFoundScreen() {
  const { colors } = useTheme();
  const styles = makeStyles(colors);
  return (
    <View style={styles.container}>
      <ScreenBackground />
      <Text style={styles.title}>Page not found</Text>
      <Link href="/" style={styles.link}>Go home</Link>
    </View>
  );
}

const makeStyles = (colors: Colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 12,
      backgroundColor: colors.background,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
    },
    link: {
      color: colors.primary,
      fontSize: 16,
    },
    plain: {
      color: colors.text,
    },
  });
