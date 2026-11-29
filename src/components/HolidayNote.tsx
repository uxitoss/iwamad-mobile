import { StyleSheet, Text } from 'react-native';
import { useHolidays } from '../hooks/useHolidays';
import { radius } from '../theme';
import type { Colors } from '../theme';
import { useTheme } from '../context/ThemeContext';

type HolidayNoteProps = {
  date: string;
};

export default function HolidayNote({ date }: HolidayNoteProps) {
  const { colors } = useTheme();
  const styles = makeStyles(colors);
  const year = Number(date.slice(0, 4));
  const { data, isPending, isError } = useHolidays(year);

  if (isPending) {
    return <Text style={styles.note}>Checking holidays</Text>;
  }

  if (isError) {
    return <Text style={styles.note}>Holidays unavailable</Text>;
  }

  const holiday = data.find((item) => item.date === date);

  if (holiday) {
    return <Text style={styles.holiday}>Public holiday: {holiday.name}</Text>;
  }

  return <Text style={styles.note}>Not a public holiday</Text>;
}

const makeStyles = (colors: Colors) =>
  StyleSheet.create({
    note: {
      alignSelf: 'flex-start',
      marginLeft: 4,
      color: colors.muted,
    },
    holiday: {
      alignSelf: 'flex-start',
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: radius.pill,
      overflow: 'hidden',
      backgroundColor: colors.accentSoft,
      color: colors.accent,
      fontWeight: '600',
    },
    plain: {
      color: colors.text,
    },
  });
