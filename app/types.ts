export interface Meal {
  id: number;
  name: string;
  cal: string;
  time: string;
  img: string;
  category: string;
}

export type ScreenType = 'Home' | 'Details' | 'Favorites';