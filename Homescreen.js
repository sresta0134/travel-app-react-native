import React from 'react';
import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity, SafeAreaView } from 'react-native';

const DESTINATIONS = [
  { id: '1', title: 'Santorini, Greece', description: 'Famous for its white buildings and stunning sunsets.', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400' },
  { id: '2', title: 'Kyoto, Japan', description: 'Experience the traditional heart of Japan with temples and gardens.', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400' },
  { id: '3', title: 'Bali, Indonesia', description: 'A tropical paradise known for its forested volcanic mountains.', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400' },
];

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Discover</Text>
      <FlatList
        data={DESTINATIONS}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card} 
            onPress={() => navigation.navigate('Details', { spot: item })}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.cardTitle}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { fontSize: 32, fontWeight: 'bold', margin: 20 },
  card: { marginHorizontal: 20, marginBottom: 20, borderRadius: 15, overflow: 'hidden', backgroundColor: '#f9f9f9', elevation: 5 },
  image: { width: '100%', height: 200 },
  cardTitle: { padding: 15, fontSize: 18, fontWeight: '600' }
});
