import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function LocationScreen({ navigation, protocolData, updateProtocol }) {
  const [mode, setMode] = useState(protocolData.location.mode || 'text');
  const [address, setAddress] = useState(protocolData.location.address || '');
  const [point, setPoint] = useState(protocolData.location.point || null);

  const handleMapPress = (event) => {
    const { locationX, locationY } = event.nativeEvent;
    const lat = (50.6199 + (110 - locationY) * 0.0002).toFixed(5);
    const lng = (26.2516 + (locationX - 150) * 0.0003).toFixed(5);
    setPoint({ x: locationX, y: locationY, lat, lng });
  };

  const handleNext = () => {
    if (mode === 'text' && !address.trim()) {
      Alert.alert('Вкажіть місце події', 'Введіть адресу текстом або оберіть точку на карті.');
      return;
    }
    if (mode === 'map' && !point) {
      Alert.alert('Оберіть точку', 'Натисніть на карту, щоб поставити мітку місця ДТП.');
      return;
    }

    updateProtocol({
      location: {
        mode,
        address: address.trim(),
        point,
      },
    });
    navigation.navigate('AccidentScheme');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Місце події</Text>
      <Text style={styles.subheading}>
        Оберіть зручний спосіб: введіть адресу текстом або поставте точку на карті.
      </Text>

      <View style={styles.tabs}>
        <Pressable
          style={[styles.tab, mode === 'text' && styles.tabActive]}
          onPress={() => setMode('text')}
        >
          <Text style={[styles.tabText, mode === 'text' && styles.tabTextActive]}>
            Текстом
          </Text>
        </Pressable>
        <Pressable
          style={[styles.tab, mode === 'map' && styles.tabActive]}
          onPress={() => setMode('map')}
        >
          <Text style={[styles.tabText, mode === 'map' && styles.tabTextActive]}>
            Точка на карті
          </Text>
        </Pressable>
      </View>

      {mode === 'text' ? (
        <View style={styles.card}>
          <Text style={styles.label}>Населений пункт, вулиця, орієнтир</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            placeholder="м. Рівне, вул. Соборна, 112 (біля перехрестя)"
            value={address}
            onChangeText={setAddress}
            multiline
          />
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.label}>Торкніться карти, щоб поставити точку ДТП:</Text>
          <Pressable style={styles.mapBox} onPress={handleMapPress}>
            <View style={styles.roadHorizontal} />
            <View style={styles.roadVertical} />
            <Text style={styles.mapHint}>вул. Соборна / перехрестя</Text>
            {point ? (
              <View
                style={[
                  styles.pin,
                  { left: point.x - 10, top: point.y - 20 },
                ]}
              >
                <Text style={styles.pinText}>📍</Text>
              </View>
            ) : null}
          </Pressable>

          <Text style={styles.coordsText}>
            {point
              ? `Обрані координати: ${point.lat}, ${point.lng}`
              : 'Точку ще не вибрано'}
          </Text>
        </View>
      )}

      <Pressable style={styles.nextButton} onPress={handleNext}>
        <Text style={styles.nextButtonText}>Далі до схеми ДТП</Text>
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
    marginBottom: 16,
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
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
  },
  multiline: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  mapBox: {
    height: 220,
    backgroundColor: '#e2e8f0',
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    justifyContent: 'flex-end',
    padding: 10,
  },
  roadHorizontal: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '46%',
    height: 28,
    backgroundColor: '#94a3b8',
  },
  roadVertical: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '46%',
    width: 28,
    backgroundColor: '#94a3b8',
  },
  mapHint: {
    fontSize: 12,
    color: '#1e293b',
    backgroundColor: 'rgba(255,255,255,0.85)',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  pin: {
    position: 'absolute',
  },
  pinText: {
    fontSize: 22,
  },
  coordsText: {
    marginTop: 10,
    fontSize: 13,
    color: '#334155',
    fontWeight: '600',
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
