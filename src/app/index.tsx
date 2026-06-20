import { useState } from 'react';
import { Image, Platform, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

export default function HomeScreen() {
  // Estados para os campos de cadastro
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        
        {/* Logo Livraria Girls MRM e Boas-vindas */}
        <ThemedView style={styles.heroSection}>
          <Image 
            // Certifique-se de que o nome do arquivo na pasta é exatamente este:
            source={require('../../assets/images/livraria.png.png')} 
            style={styles.logo}
            resizeMode="contain"
          />
          <ThemedText type="title" style={styles.title}>
            Bem-vindo
          </ThemedText>
        </ThemedView>

        {/* Formulário de Cadastro de Usuário */}
        <ThemedView type="backgroundElement" style={styles.formContainer}>
          <ThemedText type="subtitle" style={styles.formHeader}>
            Cadastro de Usuário
          </ThemedText>

          <TextInput
            style={styles.input}
            placeholder="Nome completo"
            placeholderTextColor="#999"
            value={nome}
            onChangeText={setNome}
          />

          <TextInput
            style={styles.input}
            placeholder="E-mail"
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            style={styles.input}
            placeholder="Senha"
            placeholderTextColor="#999"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          <TouchableOpacity style={styles.button} onPress={() => alert('Cadastro enviado!')}>
            <ThemedText style={styles.buttonText}>Criar Conta</ThemedText>
          </TouchableOpacity>
        </ThemedView>

        {Platform.OS === 'web' && <WebBadge />}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.four,
    gap: Spacing.two,
  },
  logo: {
    width: 180, // Tamanho da logo Livraria Girls
    height: 180,
  },
  title: {
    textAlign: 'center',
    textTransform: 'capitalize',
  },
  formContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.five,
    borderRadius: Spacing.four,
    backgroundColor: '#fff3f5', // Um fundo levemente rosado para combinar com a logo
    borderWidth: 1,
    borderColor: '#ffccd5',
  },
  formHeader: {
    textAlign: 'center',
    marginBottom: Spacing.one,
    color: '#d63384', // Cor puxada para o rosa da logo
  },
  input: {
    backgroundColor: '#FFFFFF',
    height: 50,
    borderRadius: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderWidth: 1,
    borderColor: '#ffccd5',
    fontSize: 16,
  },
  button: {
    backgroundColor: '#ff8fab', // Cor rosa pastel do tema Livraria Girls
    height: 50,
    borderRadius: Spacing.two,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.two,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
  },
});