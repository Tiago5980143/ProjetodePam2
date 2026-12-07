import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

// Exercício 1 - Interruptor de Luz
export default function InterruptorLuz() {
  // Estado booleano: começa desligada (false)
  const [ligada, setLigada] = useState(false);

  return (
    <View style={[styles.area, ligada ? styles.acesa : styles.apagada]}>
      <Text style={styles.lampada}>💡</Text>

      <Text style={[styles.mensagem, { color: ligada ? '#1e293b' : '#f8fafc' }]}>
        {ligada ? 'Luz ligada' : 'Luz desligada'}
      </Text>

      <Button
        title={ligada ? 'Desligar' : 'Ligar'}
        color={ligada ? '#dc2626' : '#16a34a'}
        onPress={() => setLigada(!ligada)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  area: {
    alignItems: 'center',
    padding: 16,
    borderRadius: 10,
    gap: 10,
  },
  acesa: {
    backgroundColor: '#fef08a',
  },
  apagada: {
    backgroundColor: '#334155',
  },
  lampada: {
    fontSize: 40,
  },
  mensagem: {
    fontSize: 18,
    fontWeight: '600',
  },
});
