import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

// Exercício 3 - Nome do Usuário
export default function NomeUsuario() {
  // Estado de texto que guarda o que o usuário digita
  const [nome, setNome] = useState('');

  return (
    <View>
      <TextInput
        style={styles.campo}
        placeholder="Seu nome"
        value={nome}
        onChangeText={setNome}
      />

      {/* Se o campo estiver vazio, mostra a mensagem padrão */}
      <Text style={styles.resultado}>
        {nome.trim() === '' ? 'Digite seu nome' : nome}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  campo: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
  resultado: {
    marginTop: 10,
    fontSize: 18,
    color: '#475569',
    textAlign: 'center',
  },
});
