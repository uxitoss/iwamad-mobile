import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from 'react-native';
import { router } from 'expo-router';
import { FirebaseError } from 'firebase/app';
import { authErrorMessage, signIn } from '../src/lib/auth';
import { useTheme } from '../src/context/ThemeContext';
import GradientFill from '../src/components/GradientFill';
import ScreenBackground from '../src/components/ScreenBackground';
import { radius } from '../src/theme';
import type { Colors } from '../src/theme';

export default function LoginScreen() {
  const { colors } = useTheme();
  const styles = makeStyles(colors);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  // both buttons wait until the user has typed an email and a password
  const isEmpty = email.trim() === '' || password === '';
  const disabled = busy || isEmpty;

  async function submit(action: typeof signIn) {
    setError('');
    setBusy(true);
    try {
      await action(email, password);
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/account');
      }
    } catch (e) {
      setError(authErrorMessage(e instanceof FirebaseError ? e.code : ''));
    } finally {
      setBusy(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScreenBackground />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>Sign in to chat about events.</Text>

        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          placeholderTextColor={colors.muted}
          autoCapitalize="none"
          keyboardType="email-address"
          autoComplete="email"
        />
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholder="Password"
          placeholderTextColor={colors.muted}
          secureTextEntry
          returnKeyType="go"
          onSubmitEditing={() => {
            if (!disabled) {
              submit(signIn);
            }
          }}
        />

        {error !== '' && <Text style={styles.error}>{error}</Text>}
        {error === '' && isEmpty && (
          <Text style={styles.hint}>Type your email and password to sign in.</Text>
        )}

        <Pressable
          onPress={() => submit(signIn)}
          disabled={disabled}
          style={({ pressed }) => [styles.primary, (pressed || disabled) && styles.dimmed]}
        >
          <GradientFill />
          <Text style={styles.primaryText}>Sign in</Text>
        </Pressable>
        <Text style={styles.or}>No account yet?</Text>
        <Pressable
          onPress={() => router.push({ pathname: '/register', params: { email: email.trim() } })}
          disabled={busy}
          style={({ pressed }) => [styles.secondary, (pressed || busy) && styles.dimmed]}
        >
          <Text style={styles.secondaryText}>Create account</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const makeStyles = (colors: Colors) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      padding: 20,
      gap: 12,
    },
    title: {
      marginTop: 20,
      fontSize: 36,
      fontWeight: '500',
      letterSpacing: -1,
      color: colors.text,
    },
    subtitle: {
      marginBottom: 12,
      fontSize: 16,
      color: colors.muted,
    },
    input: {
      minHeight: 52,
      paddingHorizontal: 20,
      borderRadius: radius.pill,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      color: colors.text,
      fontSize: 16,
    },
    error: {
      marginLeft: 8,
      color: '#F87171',
      fontSize: 15,
    },
    primary: {
      minHeight: 52,
      marginTop: 8,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.pill,
      overflow: 'hidden',
    },
    primaryText: {
      color: colors.onPrimary,
      fontSize: 17,
      fontWeight: '600',
    },
    secondary: {
      minHeight: 52,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.pill,
      backgroundColor: colors.surfaceStrong,
    },
    secondaryText: {
      color: colors.text,
      fontSize: 17,
      fontWeight: '500',
    },
    or: {
      marginTop: 12,
      textAlign: 'center',
      color: colors.muted,
    },
    hint: {
      marginLeft: 8,
      color: colors.muted,
      fontSize: 14,
    },
    dimmed: {
      opacity: 0.45,
    },
  });
