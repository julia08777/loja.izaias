import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CadastroScreen() {
  // Estados para guardar o que o usuário digita em cada campo
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');

  // Função disparada ao apertar o botão
  const handleSalvar = () => {
    Alert.alert('Sucesso', 'Registro salvo com sucesso!');
  };

  return (
    <SafeAreaView style={styles.container}>
      
      {/* Título na parte superior */}
      <Text style={styles.titulo}>Cadastro de usuário</Text>

      {/* Card centralizado */}
      <View style={styles.card}>
        
        {/* Campo: Nome */}
        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Nome</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Digite seu nome" 
            value={nome} 
            onChangeText={setNome} 
          />
        </View>

        {/* Campo: E-mail */}
        <View style={styles.inputWrapper}>
          <Text style={styles.label}>E-mail</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Digite seu e-mail" 
            keyboardType="email-address"
            value={email} 
            onChangeText={setEmail} 
          />
        </View>

        {/* Campo: Telefone */}
        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Telefone</Text>
          <TextInput 
            style={styles.input} 
            placeholder="(00) 00000-0000" 
            keyboardType="phone-pad"
            value={telefone} 
            onChangeText={setTelefone} 
          />
        </View>

        {/* Campo: Data de Nascimento */}
        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Data de nascimento</Text>
          <TextInput 
            style={styles.input} 
            placeholder="DD/MM/AAAA" 
            value={dataNascimento} 
            onChangeText={setDataNascimento} 
          />
        </View>

        {/* Botão de Ação usando Pressable */}
        <Pressable 
          style={({ pressed }) => [
            styles.botao,
            { backgroundColor: pressed ? '#003d99' : '#0056D2' } // Efeito de clique
          ]}
          onPress={handleSalvar}
        >
          <Text style={styles.textoBotao}>Salvar</Text>
        </Pressable>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    alignItems: 'center', // Isso garante que o card fique centralizado na tela
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 50, // Dá um espaço no topo da tela
    marginBottom: 30,
    color: '#333',
  },
  card: {
    backgroundColor: '#FFF',
    width: '90%', // Largura do card na tela
    padding: 20, // Padding interno exigido
    borderRadius: 10,
    borderWidth: 1, // Borda ao redor exigida
    borderColor: '#DDD',
    alignItems: 'center', // Centraliza os itens (inputs e botão) DENTRO do card
    
    // Configurações de sombra exigidas (Funciona no Android e iOS)
    elevation: 5, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  inputWrapper: {
    width: '95%', // Campos ocupando 95% da largura disponível do card
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
    backgroundColor: '#FAFAFA',
  },
  botao: {
    width: '95%', // Botão também com 95% para alinhar com os inputs
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  textoBotao: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  }
});