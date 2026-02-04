export const inventoryItems = [
  {
    id: 1,
    name: "Organic Milk",
    category: "Dairy",
    icon: "UtensilsCrossed",
    freshness: 85,
    expiryDate: "2025-02-10",
    daysRemaining: 6,
    status: "fresh"
  },
  {
    id: 2,
    name: "Broccoli",
    category: "Vegetables",
    icon: "Leaf",
    freshness: 45,
    expiryDate: "2025-02-07",
    daysRemaining: 3,
    status: "expiring"
  },
//   {
//     id: 3,
//     name: "Salmon",
//     category: "Protein",
//     icon: "Fish",
//     freshness: 30,
//     expiryDate: "2025-02-06",
//     daysRemaining: 2,
//     status: "expiring"
//   },
//   {
//     id: 4,
//     name: "Sourdough",
//     category: "Bread",
//     icon: "Wheat",
//     freshness: 60,
//     expiryDate: "2025-02-08",
//     daysRemaining: 4,
//     status: "fresh"
//   },
//   {
//     id: 5,
//     name: "Blueberries",
//     category: "Fruits",
//     icon: "Cherry",
//     freshness: 35,
//     expiryDate: "2025-02-06",
//     daysRemaining: 2,
//     status: "expiring"
//   },
//   {
//     id: 6,
//     name: "Cheddar Cheese",
//     category: "Dairy",
//     icon: "UtensilsCrossed",
//     freshness: 90,
//     expiryDate: "2025-02-18",
//     daysRemaining: 14,
//     status: "fresh"
//   },
  {
    id: 7,
    name: "Chicken Breast",
    category: "Protein",
    icon: "Feather",
    freshness: 70,
    expiryDate: "2025-02-08",
    daysRemaining: 4,
    status: "fresh"
  },
  {
    id: 8,
    name: "Spinach",
    category: "Vegetables",
    icon: "Leaf",
    freshness: 20,
    expiryDate: "2025-02-05",
    daysRemaining: 1,
    status: "expired"
  },
  {
    id: 9,
    name: "Greek Yogurt",
    category: "Dairy",
    icon: "Cup",
    freshness: 75,
    expiryDate: "2025-02-12",
    daysRemaining: 8,
    status: "fresh"
  },
  {
    id: 10,
    name: "Avocado",
    category: "Fruits",
    icon: "Leaf",
    freshness: 50,
    expiryDate: "2025-02-07",
    daysRemaining: 3,
    status: "expiring"
  },
];

export const expiryAlerts = [
  {
    id: 1,
    item: "Spinach",
    status: "expired",
    message: "Expired item automatically removed from inventory",
    date: "Today"
  },
  {
    id: 2,
    item: "Salmon",
    status: "expiring",
    message: "Expires in 2 days - use in recipes today",
    date: "Feb 6"
  },
  {
    id: 3,
    item: "Broccoli",
    status: "expiring",
    message: "Expires in 3 days - still fresh for cooking",
    date: "Feb 7"
  },
  {
    id: 4,
    item: "Blueberries",
    status: "expiring",
    message: "Expires in 2 days - freeze if not using",
    date: "Feb 6"
  },
];

export const rescipeRecipes = [
  {
    id: 1,
    name: "Pan-Seared Salmon with Broccoli",
    expiringIngredients: ["Salmon", "Broccoli"],
    dietTags: ["High-Protein", "Low-Carb"],
    cookTime: "18 min",
    difficulty: "Easy",
    foodSaved: 0.85
  },
  {
    id: 2,
    name: "Blueberry Yogurt Parfait",
    expiringIngredients: ["Blueberries", "Greek Yogurt"],
    dietTags: ["Vegetarian", "High-Protein"],
    cookTime: "5 min",
    difficulty: "Very Easy",
    foodSaved: 0.72
  },
  {
    id: 3,
    name: "Creamy Chicken & Avocado Pasta",
    expiringIngredients: ["Chicken Breast", "Avocado"],
    dietTags: ["High-Protein", "Comfort Food"],
    cookTime: "25 min",
    difficulty: "Medium",
    foodSaved: 0.68
  },
  {
    id: 4,
    name: "Sourdough Breakfast Toast",
    expiringIngredients: ["Sourdough"],
    dietTags: ["Vegetarian", "Breakfast"],
    cookTime: "8 min",
    difficulty: "Very Easy",
    foodSaved: 0.45
  },
];

export const flavorPairings = [
  {
    ingredient: "Salmon",
    pairings: [
      { compound: "Citrus", reason: "Brightens richness", pairing: "Lemon" },
      { compound: "Dill", reason: "Classic pairing", pairing: "Fresh Herbs" },
      { compound: "Caramel", reason: "Enhances umami", pairing: "Soy Sauce" }
    ]
  },
  {
    ingredient: "Broccoli",
    pairings: [
      { compound: "Garlic", reason: "Amplifies flavor", pairing: "Garlic" },
      { compound: "Butter", reason: "Creates richness", pairing: "Brown Butter" },
      { compound: "Acid", reason: "Cuts vegetable bitterness", pairing: "Lemon Juice" }
    ]
  },
//   {
//     ingredient: "Blueberries",
//     pairings: [
//       { compound: "Vanilla", reason: "Complements sweetness", pairing: "Vanilla Extract" },
//       { compound: "Lemon", reason: "Adds brightness", pairing: "Lemon Zest" },
//       { compound: "Thyme", reason: "Adds herbaceous note", pairing: "Fresh Thyme" }
//     ]
//   }
];

export const nutritionData = {
  totalCalories: 2150,
  macros: {
    protein: { value: 85, unit: "g", percentage: 28 },
    carbs: { value: 220, unit: "g", percentage: 45 },
    fats: { value: 65, unit: "g", percentage: 27 }
  },
  allergens: ["Dairy", "Fish"],
  vitaminHighlights: {
    vitaminC: 320,
    vitaminD: 45,
    calcium: 850,
    iron: 18
  }
};

export const restockingData = [
  {
    id: 1,
    item: "Organic Milk",
    stockLevel: 20,
    threshold: 30,
    trend: "decreasing",
    daysUntilEmpty: 5,
    recommendedQuantity: 2
  },
  {
    id: 2,
    item: "Eggs",
    stockLevel: 8,
    threshold: 12,
    trend: "decreasing",
    daysUntilEmpty: 3,
    recommendedQuantity: 2
  },
  {
    id: 3,
    item: "Fresh Vegetables",
    stockLevel: 15,
    threshold: 25,
    trend: "decreasing",
    daysUntilEmpty: 4,
    recommendedQuantity: 3
  },
  {
    id: 4,
    item: "Chicken Breast",
    stockLevel: 12,
    threshold: 15,
    trend: "stable",
    daysUntilEmpty: 8,
    recommendedQuantity: 1
  },
];
