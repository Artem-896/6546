import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function ParticipantsScreen({ navigation, protocolData, updateProtocol }) {
  const [activeTab, setActiveTab] = useState('A');
  const [participants, setParticipants] = useState(protocolData.participants);

  const current = participants[activeTab];

  const updateField = (field, value) => {
    setParticipants((prev) => ({
      ...prev,
      [activeTab]: {
        ...prev[activeTab],
        [field]: value,
      },
    }));
  };

  const handleNext = () => {
    const a = participants.A;
    if (!a.fullName.trim() || !a.carNumber.trim() || !a.phone.trim()) {
      Alert.alert(
        'Перевірте дані',
        'Заповніть принаймні ПІБ, номер авто та телефон для Учасника А.'
      );
      return;
    }
    updateProtocol({ participants });
    navigation.navigate('Location');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Інформація про учасників</Text>

      <View style={styles.tabs}>
        <Pressable
          style={[styles.tab, activeTab === 'A' && styles.tabActive]}
          onPress={() => setActiveTab('A')}
        >
          <Text style={[styles.tabText, activeTab === 'A' && styles.tabTextActive]}>
            Учасник А
          </Text>
        </Pressable>

        <Pressable
          style={[styles.tab, activeTab === 'B' && styles.tabActive]}
          onPress={() => setActiveTab('B')}
        >
          <Text style={[styles.tabText, activeTab === 'B' && styles.tabTextActive]}>
            Учасник Б
          </Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>ПІБ (прізвище, ім'я, по батькові)</Text>
        <TextInput
          style={styles.input}
          placeholder="Коваленко Олександр Іванович"
          value={current.fullName}
          onChangeText={(text) => updateField('fullName', text)}
        />

        <Text style={styles.label}>Дата народження</Text>
        <TextInput
          style={styles.input}
          placeholder="15.05.1994"
          value={current.birthDate}
          onChangeText={(text) => updateField('birthDate', text)}
        />

        <Text style={styles.label}>Номер авто</Text>
        <TextInput
          style={styles.input}
          placeholder="ВК 1234 АА"
          autoCapitalize="characters"
          value={current.carNumber}
          onChangeText={(text) => updateField('carNumber', text)}
        />

        <Text style={styles.label}>Телефон</Text>
        <TextInput
          style={styles.input}
          placeholder="+380 67 123 45 67"
          keyboardType="phone-pad"
          value={current.phone}
          onChangeText={(text) => updateField('phone', text)}
        />
      </View>

      <Pressable style={styles.nextButton} onPress={handleNext}>
        <Text style={styles.nextButtonText}>Далі</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 14,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#e2e8f0',
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: '#ffffff',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#475569',
  },
  tabTextActive: {
    color: '#1d4ed8',
    fontWeight: '700',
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
    fontSize: 15,
    marginBottom: 14,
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
