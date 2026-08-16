export interface MenuItem {
  id: string;
  name: string;
  category: 'starters' | 'signatures' | 'mains' | 'desserts' | 'cocktails' | 'cellar';
  price: number;
  description: string;
  shortDescription: string;
  image: string;
  ingredients: string[];
  dietaryTags: ('Vegetarian' | 'Vegan' | 'Gluten-Free' | 'Chef Choice' | 'Organic' | 'Dairy-Free')[];
  pairingSuggestion?: {
    wine: string;
    vintage?: string;
    notes: string;
  };
  calories?: number;
  isCurated?: boolean;
  preparationTime?: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  notes?: string;
  selectedPairing?: boolean;
}

export interface Reservation {
  id: string;
  confirmationCode: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  partySize: number;
  date: string;
  timeSlot: string;
  seatingArea: 'main_dining' | 'terrace' | 'chefs_counter' | 'wine_vault';
  occasion?: string;
  specialRequests?: string;
  status: 'confirmed' | 'pending' | 'seated';
  createdAt: string;
}
