import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useEvents } from '../../src/hooks/useEvents';
import HolidayNote from '../../src/components/HolidayNote';
import ChatPanel from '../../src/components/ChatPanel';
import { radius } from '../../src/theme';
import type { Colors } from '../../src/theme';
import { useTheme } from '../../src/context/ThemeContext';
import GradientFill from '../../src/components/GradientFill';
import ScreenBackground from '../../src/components/ScreenBackground';

export default function EventScreen() {
  const { colors } = useTheme();
  const styles = makeStyles(colors);
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, isPending, isError, error, refetch } = useEvents();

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
        <Text style={styles.title}>Could not load events</Text>
        <Text style={styles.plain}>{error.message}</Text>
        <Pressable onPress={() => refetch()} style={styles.button}>
          <GradientFill />
          <Text style={styles.buttonText}>Try again</Text>
        </Pressable>
      </View>
    );
  }

  const event = data.find((item) => item.id === Number(id));

  if (!event) {
    return (
      <View style={styles.screen}>
        <ScreenBackground />
        <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.container}>
          <Stack.Screen options={{ title: 'Event not found' }} />
          <Text style={styles.title}>Event not found</Text>
          <Text style={styles.plain}>No event with id {id}.</Text>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScreenBackground />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Stack.Screen options={{ title: event.title }} />
        <Text style={styles.bigTitle}>{event.title}</Text>
        <View style={styles.chips}>
          <Text style={styles.chip}>📅 {event.date}</Text>
          <Text style={styles.chip}>📍 {event.place}</Text>
        </View>
        <HolidayNote date={event.date} />

        <View style={styles.seatsCard}>
          <GradientFill />
          <Text style={styles.seatsLabel}>Seats</Text>
          <Text style={styles.seatsNumber}>{event.seats} seats</Text>
        </View>

        <ChatPanel eventId={event.id} eventTitle={event.title} />
      </ScrollView>
    </View>
  );
}

const makeStyles = (colors: Colors) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    container: {
      padding: 20,
      gap: 12,
    },
    center: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      padding: 16,
      backgroundColor: colors.background,
    },
    title: {
      fontSize: 24,
      fontWeight: '500',
      color: colors.text,
    },
    bigTitle: {
      fontSize: 40,
      fontWeight: '500',
      letterSpacing: -1,
      lineHeight: 44,
      color: colors.text,
    },
    chips: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    chip: {
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: radius.pill,
      overflow: 'hidden',
      backgroundColor: colors.surfaceStrong,
      color: colors.text,
    },
    seatsCard: {
      padding: 20,
      gap: 4,
      borderRadius: radius.card,
      overflow: 'hidden',
    },
    seatsLabel: {
      fontSize: 16,
      fontWeight: '500',
      color: colors.onPrimaryMuted,
    },
    seatsNumber: {
      fontSize: 36,
      fontWeight: '300',
      color: colors.onPrimary,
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
    plain: {
      color: colors.text,
    },
  });
