import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
export default function App() {
  const [nome, setNome] = useState('');
  const [turma, setTurma] = useState('');
  const [mensagem, setMensagem] = useState('');
  const curso = 'Desenvolvimento de Sistemas';

  function apresentarAluno() {
    if (nome.trim() === '' || curso.trim() === '') {
      Alert.alert('Erro', 'Nome e/ou curso não preenchidos.');
      return;
    } else {
      setMensagem(`Olá ${nome}, seja bem-vindo ao curso de ${curso}!`);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>SENAI</Text>

      <Text style={styles.subtitle}>Desenvolvimento de Sistemas</Text>
      <Text style={styles.subtitle2}>Aprendendo React Native</Text>

      <Text style={styles.label}>Nome Aluno</Text>
      <TextInput
        placeholder="Digite seu Nome"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <Text style={styles.label}>Turma do Aluno</Text>
      <TextInput
        placeholder="Digite sua Turma"
        value={turma}
        onChangeText={setTurma}
        style={styles.input}
      />

      <TouchableOpacity
          style={styles.botao}
          onPress={apresentarAluno}>
          <Text style={styles.textoBotao}> Apresentar </Text>
        </TouchableOpacity>

      <View style={styles.resultado}>
        <Text style={styles.textoResultado}>{mensagem}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF2F8',
    justifyContent: 'center',
    padding: 24,
  },
  titulo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#005CA9',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 15,
    color: '#66666',
    textAlign: 'center',
    marginTop: 6,
  },
  subtitle2: {
    fontSize: 15,
    color: '#66666',
    textAlign: 'center',
    marginBottom: 24,
  },

  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 6,
  },

  input: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
    backgroundColor: '#FAFAFA',
  },

  botao: {
    backgroundColor: '#005CA9',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 5,
  },

  textoBotao: {
    color: 'white',
  },

  resultado: {
    backgroundColor: '#E8F5E9',
    borderLeftWidth: 5,
    borderLeftColor: '#2E7032',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
  },

  textoResultado: {
    color: '#1B5E20',
    fontSize: 16,
    textAlign: 'center',
  },
});
