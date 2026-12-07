import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

// Exercício 4 - Mostrar e Ocultar Senha
export default function MostrarSenha() {
  const [senha, setSenha] = useState('');
  // Começa como false, ou seja, senha oculta
  const [visivel, setVisivel] = useState(false);

  return (
    <View style={styles.area}>
      <TextInput
        style={styles.campo}
        placeholder="Digite sua senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry={!visivel}
      />

      <Button
        title={visivel ? 'Ocultar senha' : 'Mostrar senha'}
        color="#0f766e"
        onPress={() => setVisivel(!visivel)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  area: {
    gap: 10,
  },
  campo: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
});
