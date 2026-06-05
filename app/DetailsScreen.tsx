import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Meal } from './types';

interface DetailsScreenProps {
  goBack: () => void;
  meal: Meal | null;
  favorites: Meal[];
  toggleFavorite: (meal: Meal) => void;
}

export default function DetailsScreen({ goBack, meal, favorites, toggleFavorite }: DetailsScreenProps) {
  const [servings, setServings] = useState<number>(1);
  const fallbackImg = 'https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

  // Check if current meal is in favorites
  const isFav = meal ? favorites.some((fav) => fav.id === meal.id) : false;

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: meal?.img || fallbackImg }} style={styles.mainImg} />
        <TouchableOpacity style={styles.backBtn} onPress={goBack}>
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.bellBtn}>
          <Ionicons name="notifications-outline" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <View style={styles.detailsSheet}>
        <View style={styles.dragHandle} />
        
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>{meal?.name || 'Beef Steak'}</Text>
          
          <View style={styles.statsRow}>
            <Ionicons name="flash-outline" size={16} color="#A0A0A0" />
            <Text style={styles.statsText}>{meal?.cal || '140 Cal'}</Text>
            <Text style={styles.statsDot}> • </Text>
            <Ionicons name="time-outline" size={16} color="#A0A0A0" />
            <Text style={styles.statsText}>{meal?.time || '25 Min'}</Text>
          </View>
          
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={16} color="#FFD700" />
            <Text style={styles.ratingText}>4.5/5</Text>
            <Text style={styles.reviewsText}>(20 Reviews)</Text>
          </View>

          <View style={styles.ingredientsHeader}>
            <View>
              <Text style={styles.sectionTitle}>Ingredients</Text>
              <Text style={styles.subText}>How many servings?</Text>
            </View>
            <View style={styles.counter}>
              <TouchableOpacity onPress={() => setServings(Math.max(1, servings - 1))}>
                <Ionicons name="remove" size={20} color="#000" />
              </TouchableOpacity>
              <Text style={styles.counterText}>{servings}</Text>
              <TouchableOpacity onPress={() => setServings(servings + 1)}>
                <Ionicons name="add" size={20} color="#000" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.ingredientItem}>
            <View style={styles.ingredientImgPlaceholder}><Text style={styles.emojiText}>🥩</Text></View>
            <Text style={styles.ingredientName}>Main Ingredient</Text>
            <Text style={styles.ingredientWeight}>{400 * servings}.0gm</Text>
          </View>
          <View style={styles.ingredientItem}>
            <View style={styles.ingredientImgPlaceholder}><Text style={styles.emojiText}>🥗</Text></View>
            <Text style={styles.ingredientName}>Vegetables</Text>
            <Text style={styles.ingredientWeight}>{100 * servings}.0gm</Text>
          </View>
        </ScrollView>

        <View style={styles.bottomActions}>
          <TouchableOpacity style={styles.startBtn}>
            <Text style={styles.startBtnText}>Start Cooking</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.favBottomBtn, isFav && { borderColor: '#FF4D4D' }]} 
            onPress={() => meal && toggleFavorite(meal)}
          >
            <Ionicons name={isFav ? "heart" : "heart-outline"} size={24} color={isFav ? "#FF4D4D" : "#000"} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  imageContainer: { height: '40%', width: '100%', position: 'relative' },
  mainImg: { width: '100%', height: '100%', resizeMode: 'cover' },
  backBtn: { position: 'absolute', top: 50, left: 20, backgroundColor: '#FFF', padding: 8, borderRadius: 12 },
  bellBtn: { position: 'absolute', top: 50, right: 20, backgroundColor: '#FFF', padding: 8, borderRadius: 12 },
  detailsSheet: { flex: 1, backgroundColor: '#FFF', marginTop: -30, borderTopLeftRadius: 30, borderTopRightRadius: 30, paddingHorizontal: 20, paddingTop: 15 },
  dragHandle: { width: 40, height: 5, backgroundColor: '#E0E0E0', borderRadius: 5, alignSelf: 'center', marginBottom: 20 },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 10 },
  statsRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  statsText: { color: '#A0A0A0', marginLeft: 4, fontSize: 14 },
  statsDot: { color: '#A0A0A0', marginHorizontal: 5 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 25 },
  ratingText: { fontWeight: 'bold', marginLeft: 5, fontSize: 14 },
  reviewsText: { color: '#A0A0A0', marginLeft: 5, fontSize: 14 },
  ingredientsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold' },
  subText: { color: '#A0A0A0', marginTop: 5 },
  counter: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F7FA', borderRadius: 20, paddingHorizontal: 15, paddingVertical: 10, borderWidth: 1, borderColor: '#EAEAEA' },
  counterText: { marginHorizontal: 15, fontSize: 16, fontWeight: 'bold' },
  ingredientItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  ingredientImgPlaceholder: { width: 40, height: 40, backgroundColor: '#F5F7FA', borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  emojiText: { fontSize: 18 },
  ingredientName: { flex: 1, fontSize: 16, fontWeight: '500' },
  ingredientWeight: { color: '#A0A0A0' },
  bottomActions: { flexDirection: 'row', alignItems: 'center', paddingTop: 10, paddingBottom: 30 },
  startBtn: { flex: 1, backgroundColor: '#4A7B8C', paddingVertical: 18, borderRadius: 30, alignItems: 'center', marginRight: 15 },
  startBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  favBottomBtn: { backgroundColor: '#FFF', padding: 16, borderRadius: 25, borderWidth: 1, borderColor: '#EAEAEA' }
});