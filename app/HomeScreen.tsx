import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Meal, ScreenType } from './types';

interface HomeScreenProps {
  onNavigate: (screen: ScreenType, params: Meal) => void;
  favorites: Meal[];
  toggleFavorite: (meal: Meal) => void;
}

export default function HomeScreen({ onNavigate, favorites, toggleFavorite }: HomeScreenProps) {
  const [activeCategory, setActiveCategory] = useState<string>('Dinner');

  const categories: string[] = ['All', 'Dinner', 'Lunch', 'Breakfast'];

  const recipes: Meal[] = [
    { id: 1, name: 'Mexican Pizza', cal: '140 Cal', time: '25 Min', category: 'Dinner', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' },
    { id: 2, name: 'Beef Steak', cal: '320 Cal', time: '45 Min', category: 'Dinner', img: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' },
    { id: 3, name: 'Avocado Toast', cal: '180 Cal', time: '10 Min', category: 'Breakfast', img: 'https://images.unsplash.com/photo-1588137378633-beaaf11c50e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' },
    { id: 4, name: 'Grilled Salmon', cal: '250 Cal', time: '30 Min', category: 'Lunch', img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' },
    { id: 5, name: 'Pancakes', cal: '400 Cal', time: '20 Min', category: 'Breakfast', img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' },
    { id: 6, name: 'Caesar Salad', cal: '120 Cal', time: '15 Min', category: 'Lunch', img: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' },
  ];

  const filteredRecipes = activeCategory === 'All'
    ? recipes
    : recipes.filter(recipe => recipe.category === activeCategory);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>What are you{'\n'}cooking today?</Text>
        <TouchableOpacity style={styles.bellIcon}>
          <Ionicons name="notifications-outline" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#A0A0A0" />
        <TextInput placeholder="Search any recipes" style={styles.searchInput} placeholderTextColor="#A0A0A0" />
      </View>

      <View style={styles.banner}>
        <View style={styles.bannerTextContainer}>
          <Text style={styles.bannerTitle}>Cook the best{'\n'}recipes at home</Text>
          <TouchableOpacity style={styles.exploreBtn}>
            <Text style={styles.exploreBtnText}>Explore</Text>
          </TouchableOpacity>
        </View>
        <Image source={{ uri: 'https://static.vecteezy.com/system/resources/thumbnails/059/250/275/small_2x/delicious-homemade-tacos-al-pastor-plated-with-fresh-toppings-and-lime-slices-for-a-vibrant-meal-experience-top-view-delicious-tacos-al-pastor-food-plate-on-a-transparent-background-free-png.png' }} style={styles.bannerImg} />
      </View>

      <Text style={styles.sectionTitleCenter}>Categories</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        <View style={styles.categoryContainer}>
          {categories.map((cat) => (
            <TouchableOpacity key={cat} style={[styles.categoryPill, activeCategory === cat && styles.categoryPillActive]} onPress={() => setActiveCategory(cat)}>
              <Text style={[styles.categoryText, activeCategory === cat && styles.categoryTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Quick & Easy</Text>
        <TouchableOpacity>
          <Text style={styles.viewAllText}>View all</Text>
        </TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.recipeContainer}>
          {filteredRecipes.map((recipe) => {
            const isFav = favorites.some((fav) => fav.id === recipe.id);

            return (
              <TouchableOpacity key={recipe.id} style={styles.recipeCard} onPress={() => onNavigate('Details', recipe)}>
                <Image source={{ uri: recipe.img }} style={styles.recipeImg} />
                <TouchableOpacity
                  style={styles.favoriteBtn}
                  onPress={() => toggleFavorite(recipe)}
                >
                  {/* Heart changes color if favorited */}
                  <Ionicons name={isFav ? "heart" : "heart-outline"} size={20} color={isFav ? "#FF4D4D" : "#000"} />
                </TouchableOpacity>
                <Text style={styles.recipeName}>{recipe.name}</Text>
                <View style={styles.recipeStats}>
                  <Ionicons name="flash-outline" size={14} color="#A0A0A0" />
                  <Text style={styles.statsText}>{recipe.cal}</Text>
                  <Text style={styles.statsDot}> • </Text>
                  <Ionicons name="time-outline" size={14} color="#A0A0A0" />
                  <Text style={styles.statsText}>{recipe.time}</Text>
                </View>
              </TouchableOpacity>
            )
          })}
        </View>
      </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 10 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#1A1A1A' },
  bellIcon: { backgroundColor: '#FFF', padding: 10, borderRadius: 15, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5, elevation: 2 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', paddingHorizontal: 15, paddingVertical: 12, borderRadius: 15, marginBottom: 20 },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 16, color: '#000' },
  banner: { backgroundColor: '#588D7E', borderRadius: 20, flexDirection: 'row', overflow: 'hidden', marginBottom: 25 },
  bannerTextContainer: { flex: 1, padding: 20, justifyContent: 'center' },
  bannerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  exploreBtn: { backgroundColor: '#FFF', paddingVertical: 8, paddingHorizontal: 20, borderRadius: 20, alignSelf: 'flex-start' },
  exploreBtnText: { color: '#000', fontWeight: 'bold', fontSize: 12 },
  bannerImg: { width: 120, height: '100%', resizeMode: 'contain' },
  sectionTitleCenter: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 15 },
  categoryScroll: { marginBottom: 25 },
  categoryContainer: { flexDirection: 'row', paddingRight: 20 },
  categoryPill: { backgroundColor: '#FFF', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 20, marginRight: 10 },
  categoryPillActive: { backgroundColor: '#4A7B8C' },
  categoryText: { color: '#666', fontWeight: '600' },
  categoryTextActive: { color: '#FFF' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold' },
  viewAllText: { color: '#588D7E', fontWeight: '600' },
  recipeContainer: { flexDirection: 'row', paddingBottom: 20 },
  recipeCard: { backgroundColor: '#F5F7FA', width: 200, marginRight: 15, borderRadius: 20 },
  recipeImg: { width: '100%', height: 140, borderRadius: 20 },
  favoriteBtn: { position: 'absolute', top: 10, right: 10, backgroundColor: '#FFF', padding: 6, borderRadius: 15 },
  recipeName: { fontSize: 16, fontWeight: 'bold', marginTop: 10, marginBottom: 5 },
  recipeStats: { flexDirection: 'row', alignItems: 'center' },
  statsText: { fontSize: 12, color: '#A0A0A0', marginLeft: 4 },
  statsDot: { color: '#A0A0A0' }
});