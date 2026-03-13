import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CadastroScreen() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const handleSalvar = () => {
    Alert.alert('Sucesso', 'Registro salvo com sucesso!');
  };
  return (
    <SafeAreaView style={styles.container}>
      
      <Text style={styles.titulo}>Cadastro de usuário</Text>
      
      <View style={styles.card}>
        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Nome</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Digite seu nome" 
            value={nome} 
            onChangeText={setNome} 
          />
        </View>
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
        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Data de nascimento</Text>
          <TextInput 
            style={styles.input} 
            placeholder="DD/MM/AAAA" 
            value={dataNascimento} 
            onChangeText={setDataNascimento} 
          />
        </View>
        <Pressable 
          style={({ pressed }) => [
            styles.botao,
            { backgroundColor: pressed ? '#1f9900' : '#00d29a' } 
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
    backgroundColor: '#f5f5f5',
    alignItems: 'center', 
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 50,
    marginBottom: 30,
    color: '#333333',
  },
  card: {
    backgroundColor: '#ffffff',
    width: '90%', 
    padding: 20, 
    borderRadius: 10,
    borderWidth: 1, 
    borderColor: '#dddddd',
    alignItems: 'center',
    
    elevation: 5, 
    shadowColor: '#000000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  inputWrapper: {
    width: '95%', 
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555555',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  botao: {
    width: '95%', 
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  textoBotao: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  }
});