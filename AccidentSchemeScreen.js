import { useRef, useState } from 'react';
import {
  Alert,
  PanResponder,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import * as ImagePicker from 'expo-image-picker';

const COLORS = [
  { label: 'Авто А', value: '#2563eb' },
  { label: 'Авто Б', value: '#dc2626' },
  { label: 'Дорога', value: '#0f172a' },
];

export default function AccidentSchemeScreen({ navigation, protocolData }) {
  const [paths, setPaths] = useState([]);
  const [currentPath, setCurrentPath] = useState('');
  const [strokeColor, setStrokeColor] = useState('#2563eb');
  const [attachedFile, setAttachedFile] = useState('');

  const currentPathRef = useRef('');
  const strokeColorRef = useRef(strokeColor);
  strokeColorRef.current = strokeColor;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) => {
        const { locationX, locationY } = evt.nativeEvent;
        const start = `M${locationX.toFixed(1)},${locationY.toFixed(1)}`;
        currentPathRef.current = start;
        setCurrentPath(start);
      },
      onPanResponderMove: (evt) => {
        const { locationX, locationY } = evt.nativeEvent;
        const next = `${currentPathRef.current} L${locationX.toFixed(1)},${locationY.toFixed(1)}`;
        currentPathRef.current = next;
        setCurrentPath(next);
      },
      onPanResponderRelease: () => {
        if (currentPathRef.current) {
          const finished = {
            d: currentPathRef.current,
            color: strokeColorRef.current,
          };
          setPaths((prev) => [...prev, finished]);
        }
        currentPathRef.current = '';
        setCurrentPath('');
      },
    })
  ).current;

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.7,
      });

      if (!result.canceled && result.assets?.length > 0) {
        const asset = result.assets[0];
        setAttachedFile(asset.fileName || 'scheme_photo.jpg');
      }
    } catch (e) {
      Alert.alert('Помилка', 'Не вдалося відкрити галерею на цьому пристрої.');
    }
  };

  const handleFinish = () => {
    if (paths.length === 0 && !attachedFile) {
      Alert.alert('Додайте схему', 'Намалюйте ескіз на полотні або прикріпіть файл.');
      return;
    }

    const locText =
      protocolData.location.mode === 'text'
        ? protocolData.location.address
        : `${protocolData.location.point?.lat}, ${protocolData.location.point?.lng}`;

    Alert.alert(
      'Протокол сформовано',
      `Дата: ${protocolData.date} ${protocolData.time}
Учасник А: ${protocolData.participants.A.fullName} (${protocolData.participants.A.carNumber})
Місце: ${locText}
Схема: ${attachedFile || `намальовано (${paths.length} штрихів)`}`,
      [
        {
          text: 'На головну',
          onPress: () => navigation.popToTop(),
        },
      ]
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Схема ДТП</Text>
      <Text style={styles.subheading}>
        Намалюйте ескіз розташування авто або прикріпіть готове зображення.
      </Text>

      <View style={styles.colorRow}>
        {COLORS.map((item) => (
          <Pressable
            key={item.value}
            style={[
              styles.colorChip,
              strokeColor === item.value && styles.colorChipActive,
            ]}
            onPress={() => setStrokeColor(item.value)}
          >
            <View style={[styles.dot, { backgroundColor: item.value }]} />
            <Text style={styles.colorLabel}>{item.label}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.canvas} {...panResponder.panHandlers}>
        <Svg style={StyleSheet.absoluteFill}>
          {paths.map((item, idx) => (
            <Path
              key={idx}
              d={item.d}
              stroke={item.color}
              strokeWidth={4}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
          {currentPath ? (
            <Path
              d={currentPath}
              stroke={strokeColor}
              strokeWidth={4}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null}
        </Svg>
        {paths.length === 0 && !currentPath ? (
          <Text style={styles.canvasHint}>Малюйте пальцем тут</Text>
        ) : null}
      </View>

      <View style={styles.actionsRow}>
        <Pressable
          style={styles.toolButton}
          onPress={() => setPaths((prev) => prev.slice(0, -1))}
        >
          <Text style={styles.toolButtonText}>Скасувати крок</Text>
        </Pressable>
        <Pressable style={styles.toolButton} onPress={() => setPaths([])}>
          <Text style={styles.toolButtonText}>Очистити</Text>
        </Pressable>
      </View>

      <Pressable style={styles.attachButton} onPress={pickImage}>
        <Text style={styles.attachButtonText}>
          {attachedFile ? `Прикріплено: ${attachedFile}` : 'Прикріпити файл з галереї'}
        </Text>
      </Pressable>

      <Pressable style={styles.finishButton} onPress={handleFinish}>
        <Text style={styles.finishButtonText}>Завершити оформлення</Text>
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
    marginBottom: 14,
  },
  colorRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  colorChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  colorChipActive: {
    borderColor: '#1d4ed8',
    backgroundColor: '#eff6ff',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
  },
  colorLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1e293b',
  },
  canvas: {
    height: 250,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  canvasHint: {
    color: '#94a3b8',
    fontSize: 15,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  toolButton: {
    flex: 1,
    backgroundColor: '#e2e8f0',
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
  },
  toolButtonText: {
    color: '#1e293b',
    fontSize: 14,
    fontWeight: '600',
  },
  attachButton: {
    backgroundColor: '#e0e7ff',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  attachButtonText: {
    color: '#1e40af',
    fontSize: 15,
    fontWeight: '700',
  },
  finishButton: {
    backgroundColor: '#16a34a',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  finishButtonText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '700',
  },
});
