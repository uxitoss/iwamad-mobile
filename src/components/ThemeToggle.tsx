import { useEffect } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../context/ThemeContext';

const TRACK_WIDTH = 64;
const KNOB_SIZE = 28;
const PADDING = 3;
const KNOB_TRAVEL = TRACK_WIDTH - KNOB_SIZE - PADDING * 2;

// A switch like on iOS: sun on the left in light mode, moon on the right in dark mode.
export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  const progress = useSharedValue(isDark ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(isDark ? 1 : 0, { duration: 250 });
  }, [isDark, progress]);

  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(progress.value, [0, 1], ['#ECEAF2', '#2A1B5E']),
  }));

  const knobStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: progress.value * KNOB_TRAVEL }],
    backgroundColor: interpolateColor(progress.value, [0, 1], ['#FFFFFF', '#4B2FD6']),
  }));

  return (
    <Pressable
      onPress={toggleTheme}
      accessibilityRole="switch"
      accessibilityState={{ checked: isDark }}
      accessibilityLabel="Dark theme"
      hitSlop={8}
    >
      <Animated.View style={[styles.track, trackStyle]}>
        {isDark && <Text style={[styles.star, styles.starOne]}>✦</Text>}
        {isDark && <Text style={[styles.star, styles.starTwo]}>✦</Text>}
        <Animated.View style={[styles.knob, knobStyle]}>
          <Text style={styles.icon}>{isDark ? '🌙' : '☀️'}</Text>
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: {
    width: TRACK_WIDTH,
    height: KNOB_SIZE + PADDING * 2,
    padding: PADDING,
    borderRadius: 999,
    justifyContent: 'center',
  },
  knob: {
    width: KNOB_SIZE,
    height: KNOB_SIZE,
    borderRadius: KNOB_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0px 2px 6px rgba(0, 0, 0, 0.25)',
  },
  icon: {
    fontSize: 16,
  },
  star: {
    position: 'absolute',
    color: '#FFFFFF',
    fontSize: 8,
  },
  starOne: {
    left: 10,
    top: 8,
  },
  starTwo: {
    left: 20,
    top: 18,
    fontSize: 6,
  },
});
