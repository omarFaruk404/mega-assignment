import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Meal } from './types';

interface FavoritesScreenProps {
  favorites: Meal[];
  toggleFavorite: (meal: Meal) => void;
}

export default function FavoritesScreen({ favorites, toggleFavorite }: FavoritesScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Favorites</Text>
      
      {favorites.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="heart-dislike-outline" size={60} color="#D0D0D0" />
          <Text style={styles.emptyText}>No favorites yet!</Text>
          <Text style={styles.emptySubText}>Go find some tasty recipes.</Text>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.listContainer}>
            {favorites.map((item) => (
              <View key={item.id} style={styles.favCard}>
                <Image source={{ uri: item.img }} style={styles.favImg} />
                <View style={styles.favDetails}>
                  <Text style={styles.favName}>{item.name}</Text>
                  <View style={styles.statsRow}>
                    <Ionicons name="flash-outline" size={12} color="#A0A0A0" />
                    <Text style={styles.statsText}>{item.cal}</Text>
                    <Text style={styles.statsDot}> • </Text>
                    <Ionicons name="time-outline" size={12} color="#A0A0A0" />
                    <Text style={styles.statsText}>{item.time}</Text>
                  </View>
                </View>
                <TouchableOpacity 
                  style={styles.deleteBtn} 
                  onPress={() => toggleFavorite(item)}
                >
                  <Ionicons name="trash" size={20} color="#FF4D4D" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA', paddingTop: 20 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 25 },
  listContainer: { paddingHorizontal: 20, paddingBottom: 20 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 100 },
  emptyText: { fontSize: 18, fontWeight: 'bold', color: '#666', marginTop: 15 },
  emptySubText: { fontSize: 14, color: '#A0A0A0', marginTop: 5 },
  favCard: { flexDirection: 'row', backgroundColor: '#FFF', padding: 10, borderRadius: 20, alignItems: 'center', marginBottom: 15, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 5, elevation: 1 },
  favImg: { width: 70, height: 70, borderRadius: 15 },
  favDetails: { flex: 1, marginLeft: 15 },
  favName: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  statsRow: { flexDirection: 'row', alignItems: 'center' },
  statsText: { fontSize: 12, color: '#A0A0A0', marginLeft: 4 },
  statsDot: { color: '#A0A0A0', marginHorizontal: 3 },
  deleteBtn: { padding: 10 }
});