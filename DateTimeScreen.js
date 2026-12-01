import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function DateTimeScreen({ navigation, protocolData, updateProtocol }) {
  const [date, setDate] = useState(protocolData.date || '');
  const [time, setTime] = useState(protocolData.time || '');

  const fillNow = () => {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = now.getFullYear();
    const hh = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');

    setDate(`${dd}.${mm}.${yyyy}`);
    setTime(`${hh}:${min}`);
  };

  const handleNext = () => {
    if (!date.trim() || !time.trim()) {
      Alert.alert('Заповніть поля', 'Вкажіть дату та час події або натисніть автозаповнення.');
      return;
    }
    updateProtocol({ date: date.trim(), time: time.trim() });
    navigation.navigate('Participants');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Коли сталася подія?</Text>
      <Text style={styles.subheading}>
        Введіть дату та час ДТП або підставте поточний момент.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Дата події (ДД.ММ.РРРР)</Text>
        <TextInput
          style={styles.input}
          placeholder="01.12.2026"
          value={date}
          onChangeText={setDate}
          keyboardType="numbers-and-punctuation"
        />

        <Text style={styles.label}>Час події (ГГ:ХХ)</Text>
        <TextInput
          style={styles.input}
          placeholder="14:30"
          value={time}
          onChangeText={setTime}
          keyboardType="numbers-and-punctuation"
        />

        <Pressable style={styles.secondaryButton} onPress={fillNow}>
          <Text style={styles.secondaryButtonText}>Встановити поточні дату і час</Text>
        </Pressable>
      </View>

      <Pressable style={styles.nextButton} onPress={handleNext}>
        <Text style={styles.nextButtonText}>Далі</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 6,
  },
  subheading: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 18,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  secondaryButton: {
    backgroundColor: '#e0e7ff',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#1e40af',
    fontSize: 14,
    fontWeight: '700',
  },
  nextButton: {
    backgroundColor: '#1d4ed8',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
