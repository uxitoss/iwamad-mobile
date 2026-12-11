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
import { router, useLocalSearchParams } from 'expo-router';
import { FirebaseError } from 'firebase/app';
import { authErrorMessage, signUp } from '../src/lib/auth';
import { useTheme } from '../src/context/ThemeContext';
import GradientFill from '../src/components/GradientFill';
import ScreenBackground from '../src/components/ScreenBackground';
import { radius } from '../src/theme';
import type { Colors } from '../src/theme';

export default function RegisterScreen() {
  const { colors } = useTheme();
  const styles = makeStyles(colors);
  // the email typed on the Sign in screen comes along, so it is not typed twice
  const params = useLocalSearchParams<{ email?: string }>();
  const [email, setEmail] = useState(params.email ?? '');
  const [password, setPassword] = useState('');
  const [repeat, setRepeat] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const isEmpty = email.trim() === '' || password === '' || repeat === '';
  const disabled = busy || isEmpty;

  async function handleCreate() {
    if (password !== repeat) {
      setError('Passwords do not match');
      return;
    }
    setError('');
    setBusy(true);
    try {
      // Firebase refuses a second account on the same email (auth/email-already-in-use)
      await signUp(email, password);
      // close Create account and Sign in, back to where the user started
      if (router.canGoBack()) {
        router.dismiss(2);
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
        <Text style={styles.title}>New account</Text>
        <Text style={styles.subtitle}>One email, one account.</Text>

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
        />
        <TextInput
          style={styles.input}
          value={repeat}
          onChangeText={setRepeat}
          placeholder="Repeat password"
          placeholderTextColor={colors.muted}
          secureTextEntry
          returnKeyType="go"
          onSubmitEditing={() => {
            if (!disabled) {
              handleCreate();
            }
          }}
        />

        {error !== '' && <Text style={styles.error}>{error}</Text>}
        {error === '' && <Text style={styles.hint}>At least 6 characters.</Text>}

        <Pressable
          onPress={handleCreate}
          disabled={disabled}
          style={({ pressed }) => [styles.primary, (pressed || disabled) && styles.dimmed]}
        >
          <GradientFill />
          <Text style={styles.primaryText}>Create account</Text>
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
    hint: {
      marginLeft: 8,
      color: colors.muted,
      fontSize: 14,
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
    dimmed: {
      opacity: 0.45,
    },
  });
