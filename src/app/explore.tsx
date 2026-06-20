import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function TabTwoScreen() {
  const [pesquisa, setPesquisa] = useState('');
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  const handleBuscar = () => {
    if (pesquisa.trim()) {
      alert(`Buscando por: ${pesquisa}`);
    }
  };

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}>
      <ThemedView style={styles.container}>
        
        {/* Cabeçalho da Página */}
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="subtitle" style={styles.headerTitle}>Explorar Livraria</ThemedText>
          <ThemedText style={styles.centerText} themeColor="textSecondary">
            Encontre o título perfeito para a sua próxima leitura.
          </ThemedText>
        </ThemedView>

        {/* Seção de Pesquisa */}
        <ThemedView style={styles.sectionsWrapper}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Pesquise seus livros favoritos
          </ThemedText>

          <ThemedView type="backgroundElement" style={styles.searchBox}>
            <TextInput
              style={styles.input}
              placeholder="Digite o título, autor ou gênero..."
              placeholderTextColor="#999"
              value={pesquisa}
              onChangeText={setPesquisa}
              returnKeyType="search"
              onSubmitEditing={handleBuscar}
            />
            
            <Pressable 
              style={({ pressed }) => [styles.searchButton, pressed && styles.pressed]}
              onPress={handleBuscar}
            >
              <SymbolView
                tintColor="#fff"
                name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
                size={18}
              />
            </Pressable>
          </ThemedView>
        </ThemedView>

        {Platform.OS === 'web' && <WebBadge />}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    maxWidth: MaxContentWidth,
    flexGrow: 1,
  },
  titleContainer: {
    gap: Spacing.one,
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.five,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  centerText: {
    textAlign: 'center',
    fontSize: 14,
  },
  sectionsWrapper: {
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.two,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: Spacing.one,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.two,
    borderRadius: Spacing.three,
    backgroundColor: '#fff3f5', // Fundo rosado combinando com a identidade visual
    borderWidth: 1,
    borderColor: '#ffccd5',
    gap: Spacing.two,
  },
  input: {
    flex: 1,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderWidth: 1,
    borderColor: '#ffccd5',
    fontSize: 16,
    color: '#333',
  },
  searchButton: {
    backgroundColor: '#ff8fab', // Rosa tema da Livraria Girls
    width: 48,
    height: 48,
    borderRadius: Spacing.two,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
});