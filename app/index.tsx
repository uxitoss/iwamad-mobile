import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Link, router } from 'expo-router';
import { radius } from '../src/theme';
import type { Colors } from '../src/theme';
import { useTheme } from '../src/context/ThemeContext';
import GradientFill from '../src/components/GradientFill';
import ScreenBackground from '../src/components/ScreenBackground';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) {
    return 'Good morning!';
  }
  if (hour >= 12 && hour < 18) {
    return 'Good afternoon!';
  }
  return 'Good evening!';
}

const broken: number = 'text';

export default function HomeScreen() {
  const { colors } = useTheme();
  const styles = makeStyles(colors);
  const [likes, setLikes] = useState(0);

  return (
    <View style={styles.container}>
      <ScreenBackground />

      <View style={styles.greeting}>
        <Text style={styles.title}>{getGreeting()}</Text>
        <Text style={styles.name}>Starkova Veronika</Text>
      </View>

      <Text style={styles.section}>Your activity</Text>
      <View style={styles.cards}>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Likes</Text>
          <Text style={styles.bigNumber}>{likes}</Text>
          <Text style={styles.likes}>Likes: {likes}</Text>
          <Pressable
            onPress={() => setLikes(likes + 1)}
            style={({ pressed }) => [styles.likeButton, pressed && styles.likeButtonPressed]}
          >
            <Text style={styles.likeText}>Like</Text>
          </Pressable>
        </View>

        <Link href="/events" asChild>
          <Pressable style={styles.eventsCard}>
            <GradientFill />
            <Text style={styles.eventsText}>Events</Text>
          </Pressable>
        </Link>
      </View>

      <Pressable
        onPress={() => router.push('/account')}
        style={({ pressed }) => [styles.accountButton, pressed && styles.likeButtonPressed]}
      >
        <Text style={styles.accountText}>Account</Text>
      </Pressable>
    </View>
  );
}

const makeStyles = (colors: Colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
      backgroundColor: colors.background,
    },
    greeting: {
      alignItems: 'center',
      marginTop: 40,
      marginBottom: 48,
    },
    name: {
      fontSize: 18,
      marginTop: 10,
      color: colors.accent,
    },
    title: {
      fontSize: 44,
      fontWeight: '500',
      letterSpacing: -1,
      textAlign: 'center',
      color: colors.text,
    },
    section: {
      fontSize: 18,
      fontWeight: '500',
      marginBottom: 12,
      color: colors.text,
    },
    cards: {
      flexDirection: 'row',
      gap: 12,
    },
    card: {
      flex: 1,
      minHeight: 200,
      padding: 18,
      gap: 6,
      borderRadius: radius.card,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    cardLabel: {
      fontSize: 16,
      fontWeight: '500',
      color: colors.text,
    },
    bigNumber: {
      fontSize: 48,
      fontWeight: '300',
      letterSpacing: -1,
      color: colors.text,
    },
    likes: {
      fontSize: 13,
      color: colors.muted,
    },
    likeButton: {
      minHeight: 44,
      marginTop: 'auto',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.pill,
      backgroundColor: colors.surfaceStrong,
    },
    likeButtonPressed: {
      backgroundColor: colors.pressed,
    },
    likeText: {
      fontSize: 15,
      fontWeight: '500',
      color: colors.text,
    },
    eventsCard: {
      flex: 1,
      minHeight: 200,
      padding: 18,
      justifyContent: 'flex-end',
      borderRadius: radius.card,
      overflow: 'hidden',
    },
    accountButton: {
      minHeight: 52,
      marginTop: 12,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.pill,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    accountText: {
      fontSize: 17,
      fontWeight: '500',
      color: colors.text,
    },
    eventsText: {
      fontSize: 32,
      fontWeight: '500',
      letterSpacing: -0.5,
      color: colors.onPrimary,
    },
  });
