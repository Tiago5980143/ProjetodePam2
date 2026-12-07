import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import InterruptorLuz from './components/InterruptorLuz';
import AlterarEmoji from './components/AlterarEmoji';
import NomeUsuario from './components/NomeUsuario';
import MostrarSenha from './components/MostrarSenha';
import Curtidas from './components/Curtidas';

// Bloco reutilizável para dar título a cada exercício
function Exercicio({ numero, titulo, children }) {
  return (
    <View style={styles.bloco}>
      <Text style={styles.tituloBloco}>
        {numero}. {titulo}
      </Text>
      {children}
    </View>
  );
}

export default function App() {
  return (
    <View style={styles.tela}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={styles.cabecalho}>Exercícios de useState</Text>

        <Exercicio numero={1} titulo="Interruptor de Luz">
          <InterruptorLuz />
        </Exercicio>

        <Exercicio numero={2} titulo="Alterar Emoji">
          <AlterarEmoji />
        </Exercicio>

        <Exercicio numero={3} titulo="Nome do Usuário">
          <NomeUsuario />
        </Exercicio>

        <Exercicio numero={4} titulo="Mostrar e Ocultar Senha">
          <MostrarSenha />
        </Exercicio>

        <Exercicio numero={5} titulo="Sistema de Curtidas">
          <Curtidas />
        </Exercicio>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  conteudo: {
    padding: 20,
    paddingTop: 55,
    paddingBottom: 40,
  },
  cabecalho: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 20,
  },
  bloco: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 5,
    borderLeftColor: '#6366f1',
  },
  tituloBloco: {
    fontSize: 17,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 12,
  },
});
