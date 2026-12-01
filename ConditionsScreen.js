import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const CONDITIONS = [
  {
    id: 'twoCars',
    text: 'У ДТП брали участь лише два транспортні засоби',
  },
  {
    id: 'noInjuries',
    text: 'Відсутні травмовані або загиблі люди',
  },
  {
    id: 'soberDrivers',
    text: 'Обидва водії тверезі та без ознак сп’яніння',
  },
  {
    id: 'validInsurance',
    text: 'Обидва водії мають чинні поліси ОСЦПВ',
  },
  {
    id: 'agreement',
    text: 'Водії дійшли згоди щодо обставин ДТП',
  },
];

export default function ConditionsScreen({ navigation, updateProtocol }) {
  const [checked, setChecked] = useState({
    twoCars: false,
    noInjuries: false,
    soberDrivers: false,
    validInsurance: false,
    agreement: false,
  });

  const toggleItem = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allChecked = Object.values(checked).every(Boolean);

  const handleNext = () => {
    if (!allChecked) {
      Alert.alert(
        'Не всі умови підтверджено',
        'Для оформлення європротоколу потрібно поставити всі галочки.'
      );
      return;
    }
    updateProtocol({ conditionsAccepted: true });
    navigation.navigate('DateTime');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Перевірте умови оформлення</Text>
      <Text style={styles.subheading}>
        Позначте кожен пункт, якщо він відповідає обставинам події:
      </Text>

      {CONDITIONS.map((item) => {
        const isChecked = checked[item.id];
        return (
          <Pressable
            key={item.id}
            style={[styles.row, isChecked && styles.rowActive]}
            onPress={() => toggleItem(item.id)}
          >
            <View style={[styles.checkbox, isChecked && styles.checkboxChecked]}>
              {isChecked ? <Text style={styles.checkmark}>✓</Text> : null}
            </View>
            <Text style={styles.rowText}>{item.text}</Text>
          </Pressable>
        );
      })}

      <Pressable
        style={[styles.nextButton, !allChecked && styles.nextButtonDisabled]}
        onPress={handleNext}
      >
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
    marginBottom: 6,
  },
  subheading: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 18,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  rowActive: {
    borderColor: '#2563eb',
    backgroundColor: '#eff6ff',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#64748b',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    backgroundColor: '#ffffff',
  },
  checkboxChecked: {
    backgroundColor: '#1d4ed8',
    borderColor: '#1d4ed8',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '800',
  },
  rowText: {
    flex: 1,
    fontSize: 15,
    color: '#1e293b',
    lineHeight: 20,
  },
  nextButton: {
    backgroundColor: '#1d4ed8',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 14,
  },
  nextButtonDisabled: {
    backgroundColor: '#94a3b8',
  },
  nextButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
