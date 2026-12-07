import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

// Exercício 5 - Sistema de Curtidas
export default function Curtidas() {
  // Estado numérico: começa em zero
  const [curtidas, setCurtidas] = useState(0);

  function curtir() {
    setCurtidas(curtidas + 1);
  }

  function descurtir() {
    // Só diminui se for maior que zero, para nunca ficar negativo
    if (curtidas > 0) {
      setCurtidas(curtidas - 1);
    }
  }

  return (
    <View style={styles.area}>
      <Text style={styles.total}>❤️ {curtidas} curtida{curtidas === 1 ? '' : 's'}</Text>

      <View style={styles.botoes}>
        <View style={styles.botao}>
          <Button title="Curtir" color="#e11d48" onPress={curtir} />
        </View>
        <View style={styles.botao}>
          <Button
            title="Remover"
            color="#64748b"
            onPress={descurtir}
            disabled={curtidas === 0}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  area: {
    alignItems: 'center',
    gap: 12,
  },
  total: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  botoes: {
    flexDirection: 'row',
    gap: 12,
  },
  botao: {
    flex: 1,
  },
});
