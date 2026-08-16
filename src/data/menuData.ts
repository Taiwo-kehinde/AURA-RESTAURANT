import { MenuItem } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'truffle-avocado-tartine',
    name: 'Truffle Avocado Tartine',
    category: 'signatures',
    price: 24,
    shortDescription: 'Artisanal sourdough, black truffle shavings, confit heirloom tomato, micro herbs...',
    description: 'Crisped fermented sourdough brushed with cold-pressed Sicilian olive oil, layered with whipped Hass avocado, fresh Périgord black truffle carpaccio, confit heirloom tomatoes, and delicate garden micro herbs.',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=85',
    ingredients: ['Fermented Sourdough', 'Périgord Black Truffle', 'Hass Avocado', 'Confit Heirloom Tomato', 'Maldon Sea Salt', 'Cold-Pressed Olive Oil'],
    dietaryTags: ['Vegetarian', 'Organic', 'Chef Choice'],
    pairingSuggestion: {
      wine: 'Domaine Leflaive Puligny-Montrachet',
      vintage: '2020',
      notes: 'Crisp minerality and toasted brioche notes cut cleanly through the rich truffle and creamy avocado texture.'
    },
    calories: 420,
    isCurated: true,
    preparationTime: '12 mins'
  },
  {
    id: 'pistachio-joconde-opera',
    name: 'Pistachio Joconde Opera',
    category: 'desserts',
    price: 22,
    shortDescription: 'Joconde almond sponge, Sicilian pistachio ganache, raspberry coulis, 24k gold leaf...',
    description: 'Layered Joconde almond sponge steeped in wild cherry blossom essence, infused with Bronte pistachio buttercream, dark Valrhona 70% chocolate ganache, tart wild raspberry coulis, and dusted with edible 24-karat gold leaf.',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=1200&q=85',
    ingredients: ['Almond Joconde', 'Bronte Pistachio Buttercream', 'Valrhona Guanaja 70%', 'Wild Raspberry Gelée', '24k Gold Leaf'],
    dietaryTags: ['Vegetarian', 'Chef Choice'],
    pairingSuggestion: {
      wine: 'Château d’Yquem Sauternes',
      vintage: '2016',
      notes: 'Honeyed apricot, candied citrus, and subtle saffron undertones harmonize with the nutty pistachio finish.'
    },
    calories: 490,
    isCurated: true,
    preparationTime: '10 mins'
  },
  {
    id: 'wagyu-a5-tartare',
    name: 'Miyazaki A5 Wagyu Tartare',
    category: 'starters',
    price: 38,
    shortDescription: 'Smoked quail egg yolk, shallot crisps, cured caper berries, grilled milk brioche...',
    description: 'Hand-diced Grade A5 Miyazaki Wagyu beef lightly dressed with white soy, black garlic emulsion, house-cured caper blossoms, topped with a cherrywood-smoked organic quail egg and accompanied by warm toasted Hokkaido milk brioche.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85',
    ingredients: ['Miyazaki Wagyu A5', 'Smoked Quail Egg Yolk', 'Black Garlic Emulsion', 'Caper Berries', 'Toasted Milk Brioche'],
    dietaryTags: ['Chef Choice'],
    pairingSuggestion: {
      wine: 'Tenuta San Guido Sassicaia',
      vintage: '2018',
      notes: 'Velvety tannins and cedar spices elevate the unctuous marbling of the Japanese beef.'
    },
    calories: 520,
    isCurated: true,
    preparationTime: '15 mins'
  },
  {
    id: 'chilean-sea-bass',
    name: 'Pan-Seared Chilean Sea Bass',
    category: 'mains',
    price: 48,
    shortDescription: 'Saffron velouté, charred baby leeks, royal Ossetra caviar, sea samphire...',
    description: 'Sustainably wild-caught Chilean sea bass with a caramelized golden crust, nestled over sweet braised baby leeks, enveloped in an aromatic Iranian saffron velouté, and crowned with royal Ossetra caviar and coastal sea samphire.',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=85',
    ingredients: ['Patagonian Sea Bass', 'Iranian Saffron', 'Royal Ossetra Caviar', 'Braised Leeks', 'Sea Samphire', 'Cultured Churn Butter'],
    dietaryTags: ['Gluten-Free', 'Chef Choice'],
    pairingSuggestion: {
      wine: 'Meursault Domaine des Comtes Lafon',
      vintage: '2019',
      notes: 'Rich hazelnut, buttered citrus, and flinty elegance that highlights the sea bass crust.'
    },
    calories: 580,
    isCurated: true,
    preparationTime: '20 mins'
  },
  {
    id: 'burrata-charred-fig',
    name: 'Burrata di Puglia & Charred Fig',
    category: 'starters',
    price: 26,
    shortDescription: '25-year aged Modena balsamic, wild thyme honeycomb, crushed Marcona almonds...',
    description: 'Creamy handcrafted Pugliese burrata cheese paired with flame-charred Mission figs, artisanal honeycomb harvested from mountain wild thyme, drizzles of 25-year traditional balsamico di Modena, and crunchy sea-salted Marcona almonds.',
    image: 'https://images.unsplash.com/photo-1592417817098-8f3d6910985b?auto=format&fit=crop&w=1200&q=85',
    ingredients: ['Pugliese Burrata', 'Mission Figs', '25-Yr Balsamico di Modena', 'Mountain Thyme Honey', 'Marcona Almonds'],
    dietaryTags: ['Vegetarian', 'Gluten-Free', 'Organic'],
    pairingSuggestion: {
      wine: 'Billecart-Salmon Brut Rosé Champagne',
      vintage: 'NV',
      notes: 'Delicate red berry effervescence that balances the lush, velvety creaminess of fresh burrata.'
    },
    calories: 460,
    isCurated: false,
    preparationTime: '10 mins'
  },
  {
    id: 'dry-aged-duck-breast',
    name: 'Dry-Aged Challandais Duck',
    category: 'mains',
    price: 44,
    shortDescription: 'Spiced parsnip mousseline, brandied blackberry reduction, foraged morels...',
    description: '21-day dry-aged Challans duck breast scored and rendered to ruby perfection, served alongside silky roasted parsnip mousseline, pan-roasted pine forest morel mushrooms, and a deep reduction of wild blackberries and aged Armagnac.',
    image: 'https://images.unsplash.com/photo-1514944298352-f413d7a8d5fc?auto=format&fit=crop&w=1200&q=85',
    ingredients: ['Challans Duck Breast', 'Foraged Morel Mushrooms', 'Roasted Parsnip', 'Blackberries', 'Aged Armagnac'],
    dietaryTags: ['Gluten-Free', 'Chef Choice'],
    pairingSuggestion: {
      wine: 'Domaine Dujac Morey-Saint-Denis Premier Cru',
      vintage: '2017',
      notes: 'Subtle forest floor, crushed red currant, and refined earthy nuances that echo the foraged morels.'
    },
    calories: 640,
    isCurated: false,
    preparationTime: '22 mins'
  },
  {
    id: 'smoked-old-fashioned',
    name: 'AURA Smoked Old Fashioned',
    category: 'cocktails',
    price: 22,
    shortDescription: 'Japanese mizunara oak smoke, 12-year bourbon, blood orange peel, organic demerara...',
    description: 'Crafted with 12-year single-barrel Kentucky bourbon infused with Madagascar vanilla beans, stirred with house-made aromatic walnut bitters and organic raw demerara syrup, served over hand-carved crystal ice and captured under Japanese Mizunara oak smoke.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=85',
    ingredients: ['Single-Barrel 12-Yr Bourbon', 'Mizunara Oak Smoke', 'Organic Demerara', 'House Walnut Bitters', 'Blood Orange Oil'],
    dietaryTags: ['Vegan', 'Gluten-Free'],
    pairingSuggestion: {
      wine: 'Digestif Experience',
      notes: 'Perfect pairing with our Miyazaki A5 Wagyu Tartare or Pistachio Joconde Opera.'
    },
    calories: 210,
    isCurated: false,
    preparationTime: '5 mins'
  },
  {
    id: 'hibiscus-botanist-spritz',
    name: 'Hibiscus Botanical Spritz',
    category: 'cocktails',
    price: 18,
    shortDescription: 'Artisanal botanical gin, wild hibiscus cordial, elderflower tonic, sparkling brut...',
    description: 'Small-batch artisanal London dry gin infused with 22 foraged botanicals, shaken with clarified wild hibiscus cordial, organic St. Germain elderflower essence, and topped with crisp Venetian sparkling Prosecco Superiore.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=85',
    ingredients: ['Botanical Gin', 'Wild Hibiscus Cordial', 'St. Germain Elderflower', 'Prosecco Superiore DOCG', 'Fresh Rosemary'],
    dietaryTags: ['Vegan', 'Organic'],
    calories: 165,
    isCurated: false,
    preparationTime: '4 mins'
  }
];

export const RESTAURANT_DETAILS = {
  name: 'AURA',
  tagline: 'Artisanal Dining & Slow Gastronomy',
  address: '14 Berkeley Square, Mayfair, London W1J 6BQ',
  phone: '+44 (0) 20 7946 0892',
  email: 'concierge@auradining.com',
  hours: {
    lunch: 'Wed - Sun: 12:00 PM – 3:00 PM',
    dinner: 'Tue - Sun: 5:30 PM – 11:30 PM',
    lounge: 'Tue - Sun: 5:00 PM – 1:00 AM'
  },
  accolades: [
    'Michelin Guide Distinction 2025',
    'World’s 50 Best Discovery Series',
    'Sustainable Gastronomy Star'
  ]
};
