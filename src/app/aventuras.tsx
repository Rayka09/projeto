import React from 'react';
import { View, Text, Image, StyleSheet, FlatList, ScrollView } from 'react-native';

const Aventuras = () => {

  const aventuras = [
    { id: '1', titulo: 'A Ilha do Tesouro', autor: 'Robert Stevenson', ano: 1883, resumo: 'Tesouro pirata.', capa: 'https://covers.openlibrary.org/b/id/8231856-L.jpg' },
    { id: '2', titulo: 'Tom Sawyer', autor: 'Mark Twain', ano: 1876, resumo: 'Garoto aventureiro.', capa: 'https://covers.openlibrary.org/b/id/8228691-L.jpg' },
    { id: '3', titulo: 'Centro da Terra', autor: 'Júlio Verne', ano: 1864, resumo: 'Viagem subterrânea.', capa: 'https://covers.openlibrary.org/b/id/8231990-L.jpg' },
    { id: '4', titulo: 'Robinson Crusoé', autor: 'Daniel Defoe', ano: 1719, resumo: 'Sobrevivência.', capa: 'https://covers.openlibrary.org/b/id/8235116-L.jpg' },
    { id: '5', titulo: 'Tarzan', autor: 'Edgar Burroughs', ano: 1912, resumo: 'Selva.', capa: 'https://covers.openlibrary.org/b/id/8225261-L.jpg' },
    { id: '6', titulo: '20 Mil Léguas', autor: 'Júlio Verne', ano: 1870, resumo: 'Fundo do mar.', capa: 'https://covers.openlibrary.org/b/id/8235122-L.jpg' },
    { id: '7', titulo: 'Volta ao Mundo', autor: 'Júlio Verne', ano: 1873, resumo: 'Corrida global.', capa: 'https://covers.openlibrary.org/b/id/8235040-L.jpg' },
    { id: '8', titulo: 'Huckleberry Finn', autor: 'Mark Twain', ano: 1884, resumo: 'Mississippi.', capa: 'https://covers.openlibrary.org/b/id/8225631-L.jpg' },
    { id: '9', titulo: 'Rei Salomão', autor: 'Haggard', ano: 1885, resumo: 'Tesouro África.', capa: 'https://covers.openlibrary.org/b/id/8235084-L.jpg' },
    { id: '10', titulo: 'Chamado Selvagem', autor: 'Jack London', ano: 1903, resumo: 'Natureza.', capa: 'https://covers.openlibrary.org/b/id/8234156-L.jpg' },
    { id: '11', titulo: 'Peter Pan', autor: 'J.M. Barrie', ano: 1911, resumo: 'Terra do Nunca.', capa: 'https://covers.openlibrary.org/b/id/8235200-L.jpg' },
    { id: '12', titulo: 'Moby Dick', autor: 'Herman Melville', ano: 1851, resumo: 'Baleia gigante.', capa: 'https://covers.openlibrary.org/b/id/8235210-L.jpg' },
    { id: '13', titulo: 'O Hobbit', autor: 'J.R.R. Tolkien', ano: 1937, resumo: 'Jornada épica.', capa: 'https://covers.openlibrary.org/b/id/8108691-L.jpg' },
    { id: '14', titulo: 'Percy Jackson', autor: 'Rick Riordan', ano: 2005, resumo: 'Mitologia.', capa: 'https://covers.openlibrary.org/b/id/7984916-L.jpg' },
    { id: '15', titulo: 'Harry Potter', autor: 'J.K. Rowling', ano: 1997, resumo: 'Magia.', capa: 'https://covers.openlibrary.org/b/id/7984918-L.jpg' },
  ];

  const romances = [
    { id: '1', titulo: 'Orgulho e Preconceito', autor: 'Jane Austen', ano: 1813, resumo: 'Amor e classe.', capa: 'https://covers.openlibrary.org/b/id/8231995-L.jpg' },
    { id: '2', titulo: 'Romeu e Julieta', autor: 'Shakespeare', ano: 1597, resumo: 'Amor proibido.', capa: 'https://covers.openlibrary.org/b/id/8232001-L.jpg' },
    { id: '3', titulo: 'Como Eu Era Antes', autor: 'Jojo Moyes', ano: 2012, resumo: 'Amor marcante.', capa: 'https://covers.openlibrary.org/b/id/8232007-L.jpg' },
    { id: '4', titulo: 'A Culpa é das Estrelas', autor: 'John Green', ano: 2012, resumo: 'Amor jovem.', capa: 'https://covers.openlibrary.org/b/id/8232012-L.jpg' },
    { id: '5', titulo: 'Diário de uma Paixão', autor: 'Nicholas Sparks', ano: 1996, resumo: 'Amor eterno.', capa: 'https://covers.openlibrary.org/b/id/8235300-L.jpg' },
    { id: '6', titulo: 'Crepúsculo', autor: 'Stephenie Meyer', ano: 2005, resumo: 'Amor vampiro.', capa: 'https://covers.openlibrary.org/b/id/8235305-L.jpg' },
    { id: '7', titulo: 'PS Eu Te Amo', autor: 'Cecelia Ahern', ano: 2004, resumo: 'Amor após perda.', capa: 'https://covers.openlibrary.org/b/id/8235310-L.jpg' },
    { id: '8', titulo: 'Eleanor & Park', autor: 'Rainbow Rowell', ano: 2013, resumo: 'Amor adolescente.', capa: 'https://covers.openlibrary.org/b/id/8235315-L.jpg' },
    { id: '9', titulo: 'Um Dia', autor: 'David Nicholls', ano: 2009, resumo: 'Amor ao longo do tempo.', capa: 'https://covers.openlibrary.org/b/id/8235320-L.jpg' },
    { id: '10', titulo: 'Simplesmente Acontece', autor: 'Cecelia Ahern', ano: 2004, resumo: 'Destino e amor.', capa: 'https://covers.openlibrary.org/b/id/8235325-L.jpg' },
  ];

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Image source={{ uri: item.capa }} style={styles.capa} />
      <Text style={styles.titulo}>{item.titulo}</Text>
      <Text style={styles.info}>{item.autor}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      
      <Text style={styles.secao}>📚 Aventuras</Text>
      <FlatList
        data={aventuras}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
      />

      <Text style={styles.secao}>❤️ Romance</Text>
      <FlatList
        data={romances}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
      />

    </ScrollView>
  );
};

export default Aventuras;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  secao: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    margin: 10,
  },
  card: {
    width: 130,
    marginLeft: 10,
  },
  capa: {
    width: '100%',
    height: 190,
    borderRadius: 10,
  },
  titulo: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  info: {
    color: '#aaa',
    fontSize: 10,
  },
}); 