import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import DetailsScreen from './DetailsScreen';
import FavoritesScreen from './FavouritesScreen';
import HomeScreen from './HomeScreen';
import { Meal, ScreenType } from './types';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('Home');
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);

  const navigate = (screen: ScreenType, params: Meal | null = null) => {
    setCurrentScreen(screen);
    if (params) setSelectedMeal(params);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Details':
        return <DetailsScreen goBack={() => navigate('Home')} meal={selectedMeal} />;
      case 'Favorites':
        return <FavoritesScreen />;
      case 'Home':
      default:
        return <HomeScreen onNavigate={navigate} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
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
            <Ionicons name="heart-outline" size={24} color={currentScreen === 'Favorites' ? '#4A7B8C' : '#A0A0A0'} />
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
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  content: {
    flex: 1,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 30,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5,
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 10,
    color: '#A0A0A0',
    marginTop: 4,
  },
  navTextActive: {
    color: '#4A7B8C',
    fontWeight: 'bold',
  }
});