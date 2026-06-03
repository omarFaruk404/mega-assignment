import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Meal } from './types';

export default function FavoritesScreen() {
  const favorites: Meal[] = [
    { id: 1, name: 'Dumplings', cal: '150 Cal', time: '30 Min', img: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' }
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Favorite</Text>
      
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
              <TouchableOpacity style={styles.deleteBtn}>
                <Ionicons name="trash" size={20} color="#FF4D4D" />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA', paddingTop: 20 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 25 },
  listContainer: { paddingHorizontal: 20 },
  favCard: { flexDirection: 'row', backgroundColor: '#FFF', padding: 10, borderRadius: 20, alignItems: 'center', marginBottom: 15, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 5, elevation: 1 },
  favImg: { width: 70, height: 70, borderRadius: 15 },
  favDetails: { flex: 1, marginLeft: 15 },
  favName: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  statsRow: { flexDirection: 'row', alignItems: 'center' },
  statsText: { fontSize: 12, color: '#A0A0A0', marginLeft: 4 },
  statsDot: { color: '#A0A0A0', marginHorizontal: 3 },
  deleteBtn: { padding: 10 }
});