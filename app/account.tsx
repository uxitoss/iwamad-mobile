import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';
import { decodeTokenPayload } from '../src/lib/jwt';
import { useTheme } from '../src/context/ThemeContext';
import GradientFill from '../src/components/GradientFill';
import ScreenBackground from '../src/components/ScreenBackground';
import { radius } from '../src/theme';
import type { Colors } from '../src/theme';

export default function AccountScreen() {
  const { colors } = useTheme();
  const styles = makeStyles(colors);
  const { user, status } = useAuth();
  const [minutesLeft, setMinutesLeft] = useState<number | null>(null);

  useEffect(() => {
    if (!user) {
      return;
    }
    user.getIdToken().then((token) => {
      const payload = decodeTokenPayload(token);
      setMinutesLeft(Math.round((payload.exp * 1000 - Date.now()) / 60000));
    });
  }, [user]);

  if (status === 'loading') {
    return (
      <View style={styles.center}>
        <ScreenBackground />
        <Text style={styles.muted}>Checking sign-in</Text>
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.screen}>
      <ScreenBackground />
      <View style={styles.card}>
        <GradientFill />
        <Text style={styles.avatar}>{(user.email ?? '?').charAt(0).toUpperCase()}</Text>
        <Text style={styles.signedIn}>Signed in as {user.email}</Text>
        {minutesLeft !== null && (
          <Text style={styles.token}>Token expires in {minutesLeft} min</Text>
        )}
      </View>

      <Pressable
        onPress={() => signOutUser()}
        style={({ pressed }) => [styles.signOut, pressed && styles.pressed]}
      >
        <Text style={styles.signOutText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const makeStyles = (colors: Colors) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      padding: 20,
      gap: 16,
      backgroundColor: colors.background,
    },
    center: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background,
    },
    muted: {
      color: colors.muted,
      fontSize: 16,
    },
    card: {
      marginTop: 20,
      padding: 24,
      gap: 8,
      borderRadius: radius.card,
      overflow: 'hidden',
    },
    avatar: {
      width: 56,
      height: 56,
      marginBottom: 8,
      borderRadius: 28,
      overflow: 'hidden',
      textAlign: 'center',
      lineHeight: 56,
      fontSize: 24,
      fontWeight: '600',
      color: colors.onPrimary,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
    signedIn: {
      fontSize: 20,
      fontWeight: '500',
      color: colors.onPrimary,
    },
    token: {
      fontSize: 15,
      color: colors.onPrimaryMuted,
    },
    signOut: {
      minHeight: 52,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.pill,
      backgroundColor: colors.surfaceStrong,
    },
    signOutText: {
      color: colors.text,
      fontSize: 17,
      fontWeight: '500',
    },
    pressed: {
      opacity: 0.7,
    },
  });
