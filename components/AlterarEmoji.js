import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

// Exercício 2 - Alterar Emoji
export default function AlterarEmoji() {
  // Estado de texto: começa com o emoji neutro
  const [emoji, setEmoji] = useState('😐');

  function trocarEmoji() {
    // Se estiver neutro vira feliz, se estiver feliz volta a ser neutro
    setEmoji(emoji === '😐' ? '😁' : '😐');
  }

  return (
    <View style={styles.area}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Button title="Trocar emoji" color="#6366f1" onPress={trocarEmoji} />
    </View>
  );
}

const styles = StyleSheet.create({
  area: {
    alignItems: 'center',
    gap: 10,
  },
  emoji: {
    fontSize: 60,
  },
});
