import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Animated, { FadeIn, FadeOut, LinearTransition, ZoomIn } from 'react-native-reanimated';
import type { CampusEvent } from '../data/events';
import { radius } from '../theme';
import type { Colors } from '../theme';
import { useTheme } from '../context/ThemeContext';
import GradientFill from './GradientFill';

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

type EventRowProps = {
  event: CampusEvent;
  saved: boolean;
  onOpen: (id: number) => void;
  onToggleSaved: (id: number) => void;
};

// memo: skip the render when every prop is the same as last time.
export const EventRow = memo(function EventRow({ event, saved, onOpen, onToggleSaved }: EventRowProps) {
  const { colors } = useTheme();
  const styles = makeStyles(colors);

  return (
    <Animated.View entering={FadeIn} exiting={FadeOut} layout={LinearTransition} style={styles.row}>
      <Swipeable
        friction={2}
        rightThreshold={60}
        renderRightActions={(_progress, _translation, swipeable) => (
          <Pressable
            onPress={() => {
              onToggleSaved(event.id);
              swipeable.close();
            }}
            style={styles.action}
          >
            <GradientFill />
            <Text style={styles.actionText}>{saved ? 'Unsave' : 'Save'}</Text>
          </Pressable>
        )}
      >
        <Pressable
          onPress={() => onOpen(event.id)}
          onLongPress={() => onToggleSaved(event.id)}
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
        >
          <View style={styles.dateBadge}>
            <GradientFill />
            <Text style={styles.day}>{event.date.slice(8, 10)}</Text>
            <Text style={styles.month}>{MONTHS[Number(event.date.slice(5, 7)) - 1]}</Text>
          </View>
          <View style={styles.body}>
            <Text style={styles.title}>{event.title}</Text>
            <Text style={styles.info}>{event.date} · {event.place}</Text>
            {saved && <Animated.Text entering={ZoomIn} style={styles.saved}>★ Saved</Animated.Text>}
          </View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
      </Swipeable>
    </Animated.View>
  );
});

const makeStyles = (colors: Colors) =>
  StyleSheet.create({
    row: {
      marginBottom: 12,
    },
    card: {
      minHeight: 44,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      padding: 14,
      borderRadius: radius.card,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.card,
    },
    cardPressed: {
      backgroundColor: colors.cardPressed,
    },
    dateBadge: {
      width: 54,
      height: 58,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 18,
      overflow: 'hidden',
    },
    day: {
      fontSize: 22,
      fontWeight: '500',
      color: colors.onPrimary,
    },
    month: {
      fontSize: 11,
      fontWeight: '600',
      letterSpacing: 1,
      color: colors.onPrimaryMuted,
    },
    body: {
      flex: 1,
    },
    title: {
      fontSize: 17,
      fontWeight: '500',
      color: colors.text,
    },
    info: {
      marginTop: 4,
      color: colors.muted,
    },
    saved: {
      alignSelf: 'flex-start',
      marginTop: 8,
      paddingHorizontal: 10,
      paddingVertical: 3,
      borderRadius: radius.pill,
      overflow: 'hidden',
      backgroundColor: colors.accentSoft,
      color: colors.accent,
      fontWeight: '600',
    },
    chevron: {
      fontSize: 26,
      color: colors.muted,
    },
    action: {
      minHeight: 44,
      justifyContent: 'center',
      paddingHorizontal: 24,
      marginLeft: 8,
      borderRadius: radius.card,
      overflow: 'hidden',
    },
    actionText: {
      color: colors.onPrimary,
      fontSize: 16,
      fontWeight: '600',
    },
  });
