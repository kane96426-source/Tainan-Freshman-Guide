export interface User {
  username: string;
  nickname: string;
}

export interface Review {
  id: string;
  username: string;
  nickname: string;
  rating: number; // 1-5
  comment: string;
  timestamp: number;
}

export enum FoodCategory {
  ALL = 'All',
  NOODLES = 'Noodles',
  RICE = 'Rice',
  DESSERT = 'Dessert',
  BEVERAGE = 'Beverage',
  SNACK = 'Snack',
}

export interface Restaurant {
  id: string;
  name: string;
  category: FoodCategory;
  lat: number;
  lng: number;
  description: string;
  reviews: Review[];
  imageUrl: string;
}

export interface MapViewState {
  center: [number, number];
  zoom: number;
}
