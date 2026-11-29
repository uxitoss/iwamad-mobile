import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useChat } from '../hooks/useChat';
import { DEVICE_ID, sendMessage } from '../lib/chat';
import { askNotificationPermission } from '../lib/notifications';
import { radius } from '../theme';
import type { Colors } from '../theme';
import { useTheme } from '../context/ThemeContext';
import GradientFill from './GradientFill';
import { router } from 'expo-router';
import { useAuth } from '../context/AuthContext';

type ChatPanelProps = {
  eventId: number;
  eventTitle: string;
};

export default function ChatPanel({ eventId, eventTitle }: ChatPanelProps) {
  const { colors } = useTheme();
  const styles = makeStyles(colors);
  const { messages, status } = useChat(eventId, eventTitle);
  const { user } = useAuth();
  const [text, setText] = useState('');
  const isEmpty = text.trim() === '';

  useEffect(() => {
    askNotificationPermission();
  }, []);

  function handleSend() {
    if (isEmpty) {
      return;
    }
    sendMessage(eventId, text.trim());
    setText('');
  }

  const newestFirst = [...messages].reverse();

  return (
    <View style={styles.panel}>
      <Text style={styles.heading}>Live chat</Text>
      {user ? (
        <View style={styles.composer}>
          <TextInput
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder="Write a message"
            placeholderTextColor={colors.muted}
            maxLength={200}
            onSubmitEditing={handleSend}
            returnKeyType="send"
            submitBehavior="submit"
          />
          <Pressable
            onPress={handleSend}
            disabled={isEmpty}
            style={[styles.button, isEmpty && styles.buttonDisabled]}
          >
            {!isEmpty && <GradientFill />}
            <Text style={styles.buttonText}>Send</Text>
          </Pressable>
        </View>
      ) : (
        <Pressable
          onPress={() => router.push('/login')}
          style={({ pressed }) => [styles.signInButton, pressed && styles.signInPressed]}
        >
          <Text style={styles.signInText}>Sign in to chat</Text>
        </Pressable>
      )}

      {status === 'connecting' && <Text style={styles.status}>Connecting</Text>}
      {status === 'error' && <Text style={styles.status}>Chat unavailable</Text>}
      {status === 'live' && messages.length === 0 && (
        <Text style={styles.status}>No messages yet</Text>
      )}

      {newestFirst.map((message) => {
        const mine = message.deviceId === DEVICE_ID;
        return (
          <View key={message.id} style={[styles.bubble, mine ? styles.mine : styles.theirs]}>
            {mine && <GradientFill />}
            <Text style={[styles.message, mine && styles.mineText]}>
              <Text style={[styles.author, mine && styles.mineText]}>{message.author}</Text>: {message.text}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const makeStyles = (colors: Colors) =>
  StyleSheet.create({
    panel: {
      marginTop: 8,
      padding: 18,
      gap: 10,
      borderRadius: radius.card,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    heading: {
      fontSize: 20,
      fontWeight: '500',
      color: colors.text,
    },
    composer: {
      flexDirection: 'row',
      gap: 8,
    },
    input: {
      flex: 1,
      minHeight: 48,
      paddingHorizontal: 18,
      borderRadius: radius.pill,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surfaceStrong,
      color: colors.text,
    },
    button: {
      minHeight: 48,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 22,
      borderRadius: radius.pill,
      overflow: 'hidden',
    },
    buttonDisabled: {
      backgroundColor: colors.disabled,
    },
    buttonText: {
      color: colors.onPrimary,
      fontSize: 16,
      fontWeight: '500',
    },
    status: {
      color: colors.muted,
    },
    signInButton: {
      minHeight: 48,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.pill,
      backgroundColor: colors.surfaceStrong,
    },
    signInPressed: {
      opacity: 0.7,
    },
    signInText: {
      color: colors.text,
      fontSize: 16,
      fontWeight: '500',
    },
    bubble: {
      maxWidth: '85%',
      paddingHorizontal: 14,
      paddingVertical: 9,
      borderRadius: 18,
    },
    mine: {
      alignSelf: 'flex-end',
      borderBottomRightRadius: 6,
      overflow: 'hidden',
    },
    theirs: {
      alignSelf: 'flex-start',
      borderBottomLeftRadius: 6,
      backgroundColor: colors.surfaceStrong,
    },
    message: {
      color: colors.text,
    },
    mineText: {
      color: colors.onPrimary,
    },
    author: {
      fontWeight: '600',
      color: colors.accent,
    },
    plain: {
      color: colors.text,
    },
  });
