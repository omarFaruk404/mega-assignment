import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { initialWindowMetrics, SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import DetailsScreen from './DetailsScreen';
import FavoritesScreen from './FavoritesScreen';
import HomeScreen from './HomeScreen';
import { Meal, ScreenType } from './types';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('Home');
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);

  const [favorites, setFavorites] = useState<Meal[]>([]);

  const navigate = (screen: ScreenType, params: Meal | null = null) => {
    setCurrentScreen(screen);
    if (params) setSelectedMeal(params);
  };

  const toggleFavorite = (meal: Meal) => {
    setFavorites((prevFavorites) => {
      const isAlreadyFavorite = prevFavorites.some((fav) => fav.id === meal.id);
      if (isAlreadyFavorite) {
        // Remove from favorites
        return prevFavorites.filter((fav) => fav.id !== meal.id);
      } else {
        // Add to favorites
        return [...prevFavorites, meal];
      }
    });
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Details':
        return (
          <DetailsScreen
            goBack={() => navigate('Home')}
            meal={selectedMeal}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        );
      case 'Favorites':
        return (
          <FavoritesScreen
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        );
      case 'Home':
      default:
        return (
          <HomeScreen
            onNavigate={navigate}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        );
    }
  };

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.content}>
          {renderScreen()}
        </View>

        {currentScreen !== 'Details' && (
          <View style={styles.bottomNav}>
            <TouchableOpacity style={styles.navItem} onPress={() => navigate('Home')}>
              <Ionicons name="home" size={24} color={currentScreen === 'Home' ? '#4A7B8C' : '#A0A0A0'} />
              <Text style={[styles.navText, currentScreen === 'Home' && styles.navTextActive]}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navItem} onPress={() => navigate('Favorites')}>
              <View>
                <Ionicons name={currentScreen === 'Favorites' ? "heart" : "heart-outline"} size={24} color={currentScreen === 'Favorites' ? '#4A7B8C' : '#A0A0A0'} />
                {/* Optional Notification Dot for Favorites */}
                {favorites.length > 0 && <View style={styles.badge} />}
              </View>
              <Text style={[styles.navText, currentScreen === 'Favorites' && styles.navTextActive]}>Favorites</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navItem}>
              <Ionicons name="calendar-outline" size={24} color="#A0A0A0" />
              <Text style={styles.navText}>Meal Plan</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navItem}>
              <Ionicons name="settings-outline" size={24} color="#A0A0A0" />
              <Text style={styles.navText}>Settings</Text>
            </TouchableOpacity>
          </View>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  content: { flex: 1 },
  bottomNav: {
    flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 15, paddingHorizontal: 30,
    backgroundColor: '#FFF', borderTopLeftRadius: 30, borderTopRightRadius: 30,
    shadowColor: '#000', shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 5,
  },
  navItem: { alignItems: 'center' },
  navText: { fontSize: 10, color: '#A0A0A0', marginTop: 4 },
  navTextActive: { color: '#4A7B8C', fontWeight: 'bold' },
  badge: { position: 'absolute', top: -2, right: -2, width: 8, height: 8, borderRadius: 4, backgroundColor: '#FF4D4D' }
});