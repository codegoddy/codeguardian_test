export type FoodCategory = 
  | 'produce' 
  | 'dairy' 
  | 'meat' 
  | 'seafood' 
  | 'grains' 
  | 'canned' 
  | 'frozen' 
  | 'beverages' 
  | 'snacks' 
  | 'condiments' 
  | 'bakery' 
  | 'other';

export type AisleCategory = 
  | 'produce' 
  | 'dairy' 
  | 'meat-seafood' 
  | 'bakery' 
  | 'frozen' 
  | 'canned-goods' 
  | 'dry-goods' 
  | 'beverages' 
  | 'snacks' 
  | 'condiments-spices' 
  | 'household' 
  | 'other';

export interface PantryItem {
  id: string;
  name: string;
  category: FoodCategory;
  quantity: number;
  unit: string;
  expirationDate: Date;
  dateAdded: Date;
  iconType: FoodIconType;
  notes?: string;
}

export type FoodIconType =
  | 'apple'
  | 'banana'
  | 'carrot'
  | 'broccoli'
  | 'milk'
  | 'cheese'
  | 'egg'
  | 'yogurt'
  | 'chicken'
  | 'beef'
  | 'fish'
  | 'shrimp'
  | 'bread'
  | 'pasta'
  | 'rice'
  | 'cereal'
  | 'can'
  | 'frozen'
  | 'juice'
  | 'coffee'
  | 'snack'
  | 'oil'
  | 'sauce'
  | 'generic';

export interface Recipe {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  prepTime: number;
  cookTime: number;
  servings: number;
  difficulty: 'easy' | 'medium' | 'hard';
  ingredients: RecipeIngredient[];
  instructions: string[];
  tags: string[];
}

export interface RecipeIngredient {
  name: string;
  quantity: number;
  unit: string;
  optional?: boolean;
}

export interface ShoppingListItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  aisle: AisleCategory;
  checked: boolean;
  dateAdded: Date;
}

export type ViewMode = 'inventory' | 'recipes' | 'shopping';

export type ExpirationStatus = 'fresh' | 'warning' | 'expired';

export interface InventoryFilters {
  category: FoodCategory | 'all';
  status: ExpirationStatus | 'all';
  searchQuery: string;
}
