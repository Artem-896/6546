import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>МТСБУ • Демо-застосунок</Text>
      </View>

      <Text style={styles.title}>Електронний європротокол</Text>
      <Text style={styles.description}>
        Швидке покрокове оформлення повідомлення про дорожньо-транспортну пригоду
        без виклику поліції.
      </Text>

      <View style={styles.stepsCard}>
        <Text style={styles.stepsTitle}>Етапи оформлення:</Text>
        <Text style={styles.stepItem}>1. Перевірка умов оформлення</Text>
        <Text style={styles.stepItem}>2. Дата та час події</Text>
        <Text style={styles.stepItem}>3. Інформація про учасників (А та Б)</Text>
        <Text style={styles.stepItem}>4. Місце події (адреса або точка на карті)</Text>
        <Text style={styles.stepItem}>5. Схема ДТП (ескіз або файл)</Text>
      </View>

      <Pressable
        style={styles.primaryButton}
        onPress={() => navigation.navigate('Conditions')}
      >
        <Text style={styles.primaryButtonText}>Оформити протокол</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#dbeafe',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 16,
  },
  badgeText: {
    color: '#1e40af',
    fontSize: 13,
    fontWeight: '700',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: '#475569',
    marginBottom: 24,
  },
  stepsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  stepsTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 10,
  },
  stepItem: {
    fontSize: 14,
    color: '#334155',
    marginBottom: 6,
  },
  primaryButton: {
    backgroundColor: '#1d4ed8',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '700',
  },
});
