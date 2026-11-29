import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useChat } from '../hooks/useChat';
import { sendMessage } from '../lib/chat';
import { askNotificationPermission } from '../lib/notifications';
import { colors } from '../theme';

type ChatPanelProps = {
  eventId: number;
  eventTitle: string;
};

export default function ChatPanel({ eventId, eventTitle }: ChatPanelProps) {
  const { messages, status } = useChat(eventId, eventTitle);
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
      <TextInput
        style={styles.input}
        value={text}
        onChangeText={setText}
        placeholder="Write a message"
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
        <Text style={styles.buttonText}>Send</Text>
      </Pressable>

      {status === 'connecting' && <Text style={styles.status}>Connecting</Text>}
      {status === 'error' && <Text style={styles.status}>Chat unavailable</Text>}
      {status === 'live' && messages.length === 0 && (
        <Text style={styles.status}>No messages yet</Text>
      )}

      {newestFirst.map((message) => (
        <Text key={message.id} style={styles.message}>
          <Text style={styles.author}>{message.author}</Text>: {message.text}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    marginTop: 16,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  input: {
    minHeight: 44,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.background,
    color: colors.text,
  },
  button: {
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: colors.primary,
  },
  buttonDisabled: {
    backgroundColor: colors.disabled,
  },
  buttonText: {
    color: colors.onPrimary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  status: {
    color: colors.muted,
  },
  message: {
    color: colors.text,
  },
  author: {
    fontWeight: 'bold',
    color: colors.primary,
  },
});
