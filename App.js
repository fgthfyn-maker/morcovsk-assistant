import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  StatusBar,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';

import * as FileSystem from 'expo-file-system';

export default function App() {
  const [tickets, setTickets] = useState('2');
  const [running, setRunning] = useState(false);
  const [pdfFile, setPdfFile] = useState(null);

  const pickPDF = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/pdf',
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        setPdfFile(result.assets[0]);
      }
    } catch (error) {
      console.log('Ошибка выбора PDF:', error);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.logo}>MORCOVSK</Text>
      <Text style={styles.subtitle}>OZON ASSISTANT</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Покупка билетов</Text>

        <Text style={styles.description}>
          Автоматизация участия в розыгрышах
        </Text>

        <Text style={styles.label}>Количество билетов</Text>

        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={tickets}
          onChangeText={(text) =>
            setTickets(text.replace(/[^0-9]/g, '').slice(0, 4))
          }
        />

        <TouchableOpacity style={styles.button} onPress={pickPDF}>
          <Text style={styles.buttonText}>ВЫБРАТЬ PDF</Text>
        </TouchableOpacity>

        <Text style={styles.status}>
          {pdfFile ? `Файл: ${pdfFile.name}` : 'PDF-файл не выбран'}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setRunning(!running)}
        >
          <Text style={styles.buttonText}>
            {running ? 'ОСТАНОВИТЬ' : 'НАЧАТЬ'}
          </Text>
        </TouchableOpacity>

        <Text style={styles.status}>
          Статус: {running ? 'Запущено' : 'Ожидание'}
        </Text>
      </View>

      <Text style={styles.footer}>
        MORCOVSK ASSISTANT v1.0
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101114',
    justifyContent: 'center',
    padding: 24,
  },
  logo: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: '#888888',
    textAlign: 'center',
    letterSpacing: 4,
    marginBottom: 40,
  },
  card: {
    backgroundColor: '#1d1f24',
    borderRadius: 20,
    padding: 24,
  },
  cardTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  description: {
    color: '#999999',
    marginTop: 8,
    marginBottom: 30,
  },
  label: {
    color: '#cccccc',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#2a2c32',
    color: '#ffffff',
    fontSize: 24,
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#006eff',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  status: {
    color: '#aaaaaa',
    textAlign: 'center',
    marginTop: 20,
  },
  footer: {
    color: '#555555',
    textAlign: 'center',
    marginTop: 30,
  },
});
