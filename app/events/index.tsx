import { useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { EventRow } from '../../src/components/EventRow';
import { useEvents } from '../../src/hooks/useEvents';
import { useSavedIds } from '../../src/hooks/useSavedIds';
import { radius } from '../../src/theme';
import type { Colors } from '../../src/theme';
import { useTheme } from '../../src/context/ThemeContext';
import GradientFill from '../../src/components/GradientFill';
import ScreenBackground from '../../src/components/ScreenBackground';

function openEvent(id: number) {
  router.push(`/events/${id}`);
}

export default function EventsScreen() {
  const { colors } = useTheme();
  const styles = makeStyles(colors);
  const [query, setQuery] = useState('');
  const { savedIds, toggleSaved } = useSavedIds();
  const { data, isPending, isError, error, refetch, isRefetching } = useEvents();

  if (isPending) {
    return (
      <View style={styles.center}>
        <ScreenBackground />
        <ActivityIndicator color={colors.primary} />
        <Text style={styles.plain}>Loading events</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <ScreenBackground />
        <Text style={styles.errorTitle}>Could not load events</Text>
        <Text style={styles.plain}>{error.message}</Text>
        <Pressable onPress={() => refetch()} style={styles.button}>
          <GradientFill />
          <Text style={styles.buttonText}>Try again</Text>
        </Pressable>
      </View>
    );
  }

  const shownEvents = data.filter((event) =>
    event.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <ScreenBackground />
      <FlatList
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.content}
        refreshing={isRefetching}
        onRefresh={() => refetch()}
        ListHeaderComponent={
          <View>
            <TextInput
              style={styles.search}
              value={query}
              onChangeText={setQuery}
              placeholder="Search events"
              placeholderTextColor={colors.muted}
            />
            <Text style={styles.hint}>Swipe or long-press an event to save it. Saved: {savedIds.length}</Text>
          </View>
        }
        data={shownEvents}
        keyExtractor={(e) => String(e.id)}
        renderItem={({ item }) => (
          <EventRow
            event={item}
            saved={savedIds.includes(item.id)}
            onOpen={openEvent}
            onToggleSaved={toggleSaved}
          />
        )}
        ListEmptyComponent={<Text style={styles.plain}>No events match</Text>}
      />
    </View>
  );
}

const makeStyles = (colors: Colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      padding: 16,
    },
    center: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      padding: 16,
      backgroundColor: colors.background,
    },
    errorTitle: {
      fontSize: 20,
      fontWeight: '500',
      color: colors.text,
    },
    button: {
      minHeight: 44,
      justifyContent: 'center',
      paddingHorizontal: 24,
      marginTop: 8,
      borderRadius: radius.pill,
      overflow: 'hidden',
    },
    buttonText: {
      color: colors.onPrimary,
      fontSize: 16,
      fontWeight: '500',
    },
    search: {
      minHeight: 52,
      paddingHorizontal: 20,
      borderRadius: radius.pill,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      color: colors.text,
      fontSize: 16,
    },
    hint: {
      marginTop: 12,
      marginBottom: 16,
      marginLeft: 8,
      fontSize: 13,
      color: colors.muted,
    },
    plain: {
      color: colors.text,
    },
  });
