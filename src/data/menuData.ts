export interface MenuItem {
  name: string;
  price?: number; // for single price items
  prices?: {
    [key: string]: number | string | null; // for multi-price items (e.g. 250g, 500g, 1kg, or 30ml, 200ml, Bottle)
  };
  description?: string;
  isPopular?: boolean;
  isSignature?: boolean;
  isLunchSpecial?: boolean;
}

export interface MenuCategory {
  id: string;
  title: string;
  tagline?: string;
  items: MenuItem[];
  subCategories?: {
    title: string;
    items: MenuItem[];
    note?: string;
  }[];
  note?: string;
  isSignature?: boolean;
}

export const menuCategories: MenuCategory[] = [
  {
    id: "breakfast",
    title: "Crown Mornings",
    tagline: "From sunrise to first bite, we make mornings delicious.",
    items: [
      {
        name: "American Breakfast",
        price: 549,
        description: "Bacon, scrambled egg or sunny-side-up, fries, pancake or toast, jam & butter, sausage, tea or coffee, fruits"
      },
      {
        name: "Continental Breakfast",
        price: 499,
        description: "Sunny-side-up, jam & butter, croissant, juice, sausage, fruits"
      },
      {
        name: "Indian Breakfast",
        price: 299,
        description: "Puri or sukha roti, aloo chana curry, egg"
      },
      { name: "Aloo Chana Curry", price: 120 },
      { name: "Pancake", price: 250, description: "3 pieces of fluffy pancakes" },
      { name: "Plain Omelet", price: 130 },
      { name: "Masala Omelet", price: 150 },
      { name: "2 Egg & Toast", price: 280 },
      { name: "Boiled Egg", price: 60 },
      { name: "Plain Toast with Jam & Butter", price: 199 }
    ]
  },
  {
    id: "thakali",
    title: "Thakali Khana & Thali Sets",
    tagline: "Authentic, hearty thali sets served with premium quality ingredients.",
    note: "Lunch Offer (10 AM – 1 PM): Chicken, Pork, or Fish Thali Set for Rs 349 flat.",
    subCategories: [
      {
        title: "Thakali Thali Sets (Board A)",
        note: "Owner confirmation needed: compare Board A vs Board B rates before launch",
        items: [
          { name: "Mutton Thali Set", price: 649, isPopular: true },
          { name: "Chicken Thali Set", price: 449 },
          { name: "Pork Thali Set", price: 549 },
          { name: "Fish Thali Set", price: 549 },
          { name: "Paneer Thali Set", price: 449 },
          { name: "Veg Thali Set", price: 349 }
        ]
      },
      {
        title: "Thakali Khana Sets (Board B)",
        note: "Owner confirmation needed: check if this is older pricing or secondary option",
        items: [
          { name: "Chicken Khana Set", price: 475 },
          { name: "Mutton Khana Set", price: 420 },
          { name: "Veg Khana Set", price: 350 }
        ]
      }
    ],
    items: []
  },
  {
    id: "sekuwa",
    title: "Sekuwa & Grill (Signature)",
    tagline: "Our legendary charcoal-grilled meats skewered to perfection with signature spices.",
    isSignature: true,
    subCategories: [
      {
        title: "Jhaneko Sekuwa (Per Plate)",
        items: [
          { name: "Mutton Jhaneko Sekuwa", price: 520, isSignature: true, isPopular: true },
          { name: "Chicken Jhaneko Sekuwa", price: 400, isSignature: true },
          { name: "Buff Jhaneko Sekuwa", price: 400, isSignature: true },
          { name: "Pork Jhaneko Sekuwa", price: 400, isSignature: true }
        ]
      },
      {
        title: "Sekuwa by Weight",
        note: "Owner confirmation needed: verify small print figures below for accuracy",
        items: [
          {
            name: "Mutton Sekuwa",
            prices: { "250g": 400, "500g": 715, "1kg": 2750 } // Confirm prices
          },
          {
            name: "Chicken Sekuwa",
            prices: { "250g": 400, "500g": 715, "1kg": 1350 } // Confirm prices
          },
          {
            name: "Pork Sekuwa",
            prices: { "250g": 400, "500g": 715, "1kg": 1350 } // Confirm prices
          },
          {
            name: "Buff Sekuwa",
            prices: { "250g": 350, "500g": 715, "1kg": 1350 } // Confirm prices
          }
        ]
      },
      {
        title: "Sekuwa Sets",
        items: [
          { name: "Chicken Sekuwa Set", price: 350 },
          { name: "Pork Sekuwa Set", price: 750 },
          { name: "Mutton Sekuwa Set", price: 400 },
          { name: "Buff Sekuwa Set", price: 450 },
          { name: "Bhuja Set", price: 80 },
          { name: "Sekuwa Platter (Mixed)", price: 1400, isPopular: true, description: "A combination of our finest skewered meats, perfect for sharing" }
        ]
      },
      {
        title: "Kalaiya Sekuwa Sets",
        items: [
          { name: "Chicken Kalaiya Sekuwa Set", price: 420 },
          { name: "Buff Kalaiya Sekuwa Set", price: 380 },
          { name: "Mutton Kalaiya Sekuwa Set", price: 380 },
          { name: "Pork Kalaiya Sekuwa Set", price: 380 }
        ]
      },
      {
        title: "Sekuwa Rolls",
        items: [
          { name: "Chicken Sekuwa Roll", price: 350 },
          { name: "Mutton Sekuwa Roll", price: 420 },
          { name: "Buff Sekuwa Roll", price: 350 }
        ]
      },
      {
        title: "Alternative Sekuwa Pricing (Older Board)",
        note: "Owner confirmation needed: check if this board is superseded or for raw takeaway",
        items: [
          { name: "Pork Sekuwa (Plate / Kg)", prices: { "Plate": 375, "Kg": 1225 } },
          { name: "Chicken Sekuwa (Plate / Kg)", prices: { "Plate": 290, "Kg": 850 } },
          { name: "Buff Sekuwa (Plate / Kg)", prices: { "Plate": 280, "Kg": 820 } }
        ]
      }
    ],
    items: []
  },
  {
    id: "khasi",
    title: "Khasi (Goat) & Poleko",
    tagline: "Traditional goat meat specialties & larger grilled portions off the charcoal fire.",
    subCategories: [
      {
        title: "Khasi (Goat) Specialties",
        items: [
          { name: "Bhutuwa", price: 480 },
          { name: "Chusta Tarako", price: 480 },
          { name: "Hyakula Damako", price: 480, isPopular: true },
          { name: "Rajakhani Damako", price: 550 },
          { name: "Kaan Poleko", price: 450 },
          { name: "Jibro Poleko", price: 550 },
          { name: "Sukuti Sadeko", price: 500 },
          { name: "Tauko Poleko", price: 500 },
          { name: "Kaleko Fry / Poleko", price: 400 }
        ]
      },
      {
        title: "Poleko (Grilled Portions)",
        items: [
          { name: "Chicken Wings Poleko (500g / 1kg)", prices: { "500g": 815, "1kg": 1500 } },
          { name: "Chicken Leg Poleko (500g / 1kg)", prices: { "500g": 950, "1kg": 1800 } },
          { name: "Diamond Chicken", price: 350 },
          { name: "Lasun Poleko (Garlic)", price: 250 },
          { name: "Aloo Poleko (Potato)", price: 250 },
          { name: "Pineapple Poleko", price: 250 },
          { name: "Wings Poleko Set", price: 450 },
          { name: "Mixed-Fruit Poleko", price: 350 }
        ]
      }
    ],
    items: []
  },
  {
    id: "newari",
    title: "Newari Specialties & Khaja Sets",
    tagline: "Authentic spiced delicacies and classic Newari snack sets.",
    subCategories: [
      {
        title: "Newari Specialties",
        items: [
          { name: "Haku Choila", price: 380, isPopular: true },
          { name: "Jibro Fry", price: 380 },
          { name: "Maccha Sadeko", price: 380 },
          { name: "Buff Sukuti Sadeko", price: 400 },
          { name: "Chicken Kurkure", price: 380 },
          { name: "Honey Garlic Chicken", price: 400 },
          { name: "Spicy Crispy Chicken", price: 380 },
          { name: "Crown Keema Noodles (Chicken / Veg / Buff)", price: 260 },
          { name: "Local Tichine Set", price: 350, description: "Tichine, churo, kalo bhatmas, mula achar, salad" }
        ]
      },
      {
        title: "Khaja Sets (Lunch Board Specials - Rs 199)",
        items: [
          {
            name: "Chicken Choila Khaja Set",
            price: 199,
            isLunchSpecial: true,
            description: "Chicken choila, kalo bhatmas sadeko, mixed newari achar, chiura, aloo sadeko, salad"
          },
          {
            name: "Newari Khaja Set",
            price: 199,
            isLunchSpecial: true,
            description: "Buff choila, kalo bhatmas sadeko, mixed newari achar, chiura, aloo sadeko, small fried fish, bodi ko achar, boiled fried egg, salad"
          },
          {
            name: "Pangra Khaja Set",
            price: 199,
            isLunchSpecial: true,
            description: "Pangra, kalo bhatmas sadeko, mixed newari achar, chiura, aloo sadeko, salad"
          }
        ]
      }
    ],
    items: []
  },
  {
    id: "momo",
    title: "MoMo (Dumplings)",
    tagline: "A national favorite! Our hand-folded dumplings served in standard, chilly, or jhol variants.",
    note: "Cross-referenced from multiple menu boards. Pork prices verified from the master food menu.",
    subCategories: [
      {
        title: "MoMo Pricing Table (Veg / Chicken / Buff / Pork)",
        items: [
          { name: "Steam MoMo", prices: { Veg: 120, Chicken: 160, Buff: 140, Pork: 130 } },
          { name: "Steam MoMo (C./Chilly variant)", prices: { Veg: 150, Chicken: 200, Buff: 190, Pork: 190 } },
          { name: "Fried MoMo", prices: { Veg: 160, Chicken: 180, Buff: 160, Pork: 220 } },
          { name: "Kothey MoMo", prices: { Veg: 130, Chicken: 170, Buff: 150, Pork: 210 } },
          { name: "Sadeko MoMo", prices: { Veg: 180, Chicken: 240, Buff: 220, Pork: 220 }, isPopular: true },
          { name: "Chilly MoMo", prices: { Veg: 160, Chicken: 220, Buff: 200, Pork: 210 } },
          { name: "Jhol MoMo", prices: { Veg: 190, Chicken: 230, Buff: 210, Pork: 210 } },
          { name: "Fried C. MoMo", prices: { Veg: "-", Chicken: 220, Buff: 200, Pork: 250 } }
        ]
      }
    ],
    items: []
  },
  {
    id: "chowmein_rice",
    title: "Chowmein, Thukpa & Fried Rice",
    tagline: "Wok-fired noodles and rice, perfect for a quick, filling meal.",
    note: "Lunch Offer (12 PM – 3 PM): Chowmein or Fried Rice (Buff/Chicken/Veg) for Rs 99 flat.",
    items: [
      { name: "Veg Chowmein", price: 110 },
      { name: "Egg Chowmein", price: 130 },
      { name: "Chicken Chowmein", price: 150 },
      { name: "Buff Chowmein", price: 140 },
      { name: "Mixed Chowmein", price: 230 },
      { name: "Veg Thukpa", price: 110 },
      { name: "Egg Thukpa", price: 130 },
      { name: "Chicken Thukpa", price: 150 },
      { name: "Mixed Thukpa", price: 230 },
      { name: "Veg Fried Rice", price: 180 },
      { name: "Egg Fried Rice", price: 190 },
      { name: "Chicken Fried Rice", price: 200 },
      { name: "Buff Fried Rice", price: 240 },
      { name: "Mixed Fried Rice", price: 290 }
    ]
  },
  {
    id: "appetizers",
    title: "Appetizers & Starters",
    tagline: "Veg & non-veg starters, sandeko (spiced salads), timbur-seasoned items, and Nepali swad.",
    subCategories: [
      {
        title: "Non-Veg Appetizers",
        items: [
          { name: "Chicken Chilly (Boneless)", price: 280 },
          { name: "Chicken Chilly (Bone-in)", price: 250 },
          { name: "Chicken Drumstick", price: 310 },
          { name: "Chicken Boiled", price: 230 },
          { name: "Hot Wings", price: 370 },
          { name: "Spicy Crispy Chicken", price: 325 },
          { name: "Timbur Chicken (Starter)", price: 350 },
          { name: "Chicken Roast", price: 235 },
          { name: "Sukuti Sadeko (Buff)", price: 380 },
          { name: "Buff Chilly", price: 250 },
          { name: "Buff Sausage Fried (per pc)", price: 60 },
          { name: "Chicken Sausage Fried (per pc)", price: 70 },
          { name: "Chicken Sausage Chilly", price: 250 },
          { name: "Buff Sausage Chilly", price: 240 },
          { name: "Pangra Fried", price: 380 },
          { name: "Buffalo Wings", price: 450 },
          { name: "Grilled Wings", price: 560 },
          { name: "Pork Chilly", price: 390 }
        ]
      },
      {
        title: "Veg Appetizers",
        items: [
          { name: "Green Salad", price: 150 },
          { name: "Paneer Chilly", price: 325 },
          { name: "Chips Chilly", price: 230 },
          { name: "French Fries", price: 200 },
          { name: "Mushroom Chilly", price: 200 },
          { name: "Veg Pakoda", price: 190 },
          { name: "Paneer Pakoda", price: 280 },
          { name: "Aloo Jeera", price: 150 },
          { name: "Peanut Sadeko", price: 160 },
          { name: "Masala Papad", price: 150 },
          { name: "Mustang Aloo", price: 200 }, // Confirm: owner confirmation needed
          { name: "Aloo Timbur", price: 210 },
          { name: "Sweet Corn Boiled", price: 180 },
          { name: "Wai-Wai Sandeko", price: 120 },
          { name: "Kaju Fried", price: 450 },
          { name: "Chow Chow-Peanut Sadeko", price: 120 },
          { name: "Bhatmas Sadeko", price: 150 },
          { name: "Onion Pakoda", price: 190 }
        ]
      },
      {
        title: "Sandeko (Spiced Mix)",
        items: [
          { name: "Chicken Sandeko", price: 250 },
          { name: "Peanut Sandeko", price: 150 },
          { name: "Chau Chau Sandeko", price: 200 },
          { name: "Bhuja Sandeko", price: 200 },
          { name: "Bhatmas Sandeko", price: 250 },
          { name: "Aloo Sandeko", price: 180 },
          { name: "Green Bhatmas Sadeko", price: 250 }
        ]
      },
      {
        title: "Timbur Specialties",
        items: [
          { name: "Timbur Chicken", price: 400 },
          { name: "Timbur Wings", price: 400 },
          { name: "Timbur Mushroom", price: 320 },
          { name: "Timbur Hyakula", price: 450 }
        ]
      },
      {
        title: "Fish & Local Favorites",
        note: "Owner confirmation needed: verify trout and golden fish pricing",
        items: [
          { name: "Trout (Grilled)", price: 480 }, // Confirm price
          { name: "Golden Fish", price: 450 }, // Confirm price
          { name: "Mutton ko Pakku (Nepali Swad)", price: 650 },
          { name: "Khasi ko Ledo with Steamed Rice", price: 600 }
        ]
      },
      {
        title: "Salad & Sabji",
        items: [
          { name: "Green Boil", price: 300 },
          { name: "Veg Boil", price: 320 },
          { name: "Kakro Salad (Cucumber)", price: 400 },
          { name: "Fruit Salad", price: 200 },
          { name: "Crown Special Salad", price: 450 }
        ]
      }
    ],
    items: []
  },
  {
    id: "burgers_pizza",
    title: "Burgers, Sandwiches & Pizza",
    tagline: "Comfort classics: stacked burgers, grilled sandwiches, and freshly baked pizzas.",
    subCategories: [
      {
        title: "Burgers",
        items: [
          { name: "Chicken Cheese Burger", price: 400 },
          { name: "Classic Crown Veg Burger", price: 350 },
          { name: "Buff Sekuwa Crispy Burger", price: 480, isPopular: true },
          { name: "Chicken Ham Burger", price: 280 },
          { name: "Veg Burger", price: 220 },
          { name: "Buff Smash Burger", price: 149, isLunchSpecial: true, description: "Lunch board special" }
        ]
      },
      {
        title: "Sandwiches",
        items: [
          { name: "Grilled Cheese Sandwich", price: 230 },
          { name: "Chicken Salami Sandwich", price: 270 },
          { name: "Chicken Sandwich", price: 240 },
          { name: "Veg Sandwich", price: 200 }
        ]
      },
      {
        title: "Pizza",
        items: [
          { name: "Margarita Pizza", price: 550 },
          { name: "Smoked Veg Pizza", price: 500 },
          { name: "BBQ Chicken Pizza", price: 650, isPopular: true, description: "Available on lunch board as Rs 199 special" },
          { name: "Chicken Pepperoni Pizza", price: 700 },
          { name: "Pork Kalaiya Pizza", price: 800 }
        ]
      }
    ],
    items: []
  },
  {
    id: "tadka_continental",
    title: "Tadka, Continental & Biryani",
    tagline: "Indian curries, clay-oven tandoor, continental mainlines, and cooker biryani.",
    subCategories: [
      {
        title: "Indian Tadka",
        items: [
          { name: "Chicken Tikka Masala", price: 550 },
          { name: "Chicken Tikka", price: 600 },
          { name: "Paneer Tikka", price: 600 },
          { name: "Butter Chicken", price: 550, isPopular: true },
          { name: "Mutton Roghan Gosh", price: 650 },
          { name: "Mix Veg Curry", price: 500 },
          { name: "Kadai Methi Paneer", price: 400 },
          { name: "Dal Tadka", price: 350 },
          { name: "Roti (Per Piece)", price: 50 },
          { name: "Rice (Steamed, Per Plate)", price: 120 }
        ]
      },
      {
        title: "Continental",
        items: [
          { name: "Chicken Sizzler", price: 680, isPopular: true },
          { name: "Spaghetti Carbonara", price: 700 },
          { name: "Spaghetti Bolognese", price: 600 }
        ]
      },
      {
        title: "Cooker Biryani",
        items: [
          { name: "Veg Biryani", price: 400 },
          { name: "Chicken Biryani", price: 500 },
          { name: "Mutton Biryani", price: 600, isPopular: true }
        ]
      }
    ],
    items: []
  },
  {
    id: "combos",
    title: "Combos & Lunch Deals",
    tagline: "Special promotional offers and combo meals. Great food at unbeatable value.",
    items: [
      {
        name: "Lunch Meal (12 PM – 3 PM)",
        price: 99,
        description: "Chowmein or Fried Rice (Buff/Chicken/Veg) — served flat rate"
      },
      {
        name: "Thakali Set Lunch Offer (10 AM – 1 PM)",
        price: 349,
        description: "Chicken, Pork, or Fish Thali Set — flat rate"
      },
      {
        name: "Chicken Choila Khaja Set",
        price: 199,
        description: "Chicken choila, kalo bhatmas sadeko, mixed newari achar, chiura, aloo sadeko, salad"
      },
      {
        name: "Newari Khaja Set",
        price: 199,
        description: "Buff choila, kalo bhatmas sadeko, mixed newari achar, chiura, aloo sadeko, small fried fish, bodi ko achar, boiled fried egg, salad"
      },
      {
        name: "Pangra Khaja Set",
        price: 199,
        description: "Pangra, kalo bhatmas sadeko, mixed newari achar, chiura, aloo sadeko, salad"
      },
      {
        name: "BBQ Chicken Pizza (Lunch Special)",
        price: 199,
        description: "Freshly made BBQ chicken pizza"
      },
      {
        name: "Margarita Pizza / Buff Smash Burger",
        price: 149,
        description: "Choice of Margarita pizza or a juicy buff smash burger"
      },
      {
        name: "Xitto Mittho #Crown Combo",
        price: undefined, // Confirm price: Owner confirmation needed
        description: "Momo (Veg/Chic/Buff) + Mustang Aloo + Chowmein (Veg/Chic/Buff) + Chicken/Chips Chilly"
      },
      {
        name: "#Roll Combo",
        price: undefined, // Confirm price: Owner confirmation needed
        description: "Chicken Sekuwa Roll + French Fries + Salad + Achar"
      },
      {
        name: "#Biryani Combo",
        price: undefined, // Confirm price: Owner confirmation needed
        description: "Chicken Biryani + French Fries + Raita + Salad"
      }
    ]
  },
  {
    id: "bar",
    title: "Bar & Beverages",
    tagline: "Dense selection of spirits, cocktails, and beers. 18+ only. Drink responsibly.",
    note: "All liquor prices are inclusive of 8% carrying charge on MRP. Policy: No Credit, No Discount. Underage drinking is strictly prohibited (18+).",
    subCategories: [
      {
        title: "Single Malt Whisky (30ml / 200ml / Bottle)",
        items: [
          { name: "The Singleton 18 Yrs (700ml)", prices: { "30ml": 930, "200ml": 6175, "Bottle": 21600 } },
          { name: "The Singleton 15 Yrs (700ml)", prices: { "30ml": 575, "200ml": 3825, "Bottle": 13375 } },
          { name: "The Singleton 12 Yrs (700ml)", prices: { "30ml": 445, "200ml": 2945, "Bottle": 10270 } },
          { name: "Talisker 10 Yrs (750ml)", prices: { "30ml": 445, "200ml": 2945, "Bottle": 10270 } }
        ]
      },
      {
        title: "Imported Whisky (30ml / 200ml / Bottle)",
        items: [
          { name: "JW Blue Label", prices: { "30ml": 2110, "200ml": 14050, "Bottle": 70200 } },
          { name: "JW 18 Yrs", prices: { "30ml": 1720, "200ml": 5740, "Bottle": 28650 } },
          { name: "JW Gold Label Reserve", prices: { "30ml": 600, "200ml": 4000, "Bottle": 19990 } },
          { name: "JW Double Black", prices: { "30ml": 355, "200ml": 2350, "Bottle": 11670 } },
          { name: "JW Black Label 12 Yrs", prices: { "30ml": 320, "200ml": 1965, "Bottle": 9835 } },
          { name: "JW Blonde (700ml)", prices: { "30ml": 290, "200ml": 1780, "Bottle": 6215 } },
          { name: "JW Red Label", prices: { "30ml": 225, "200ml": 1500, "Bottle": 7455 } },
          { name: "Vat 69", prices: { "30ml": 210, "200ml": 1385, "Bottle": 6915 } },
          { name: "Fire Ball", prices: { "30ml": 600, "200ml": 1790, "Bottle": 7455 } },
          { name: "Buffalo Trace", prices: { "30ml": 750, "200ml": 2225, "Bottle": 9270 } }
        ]
      },
      {
        title: "Domestic Whisky (60ml / 180ml / 750ml)",
        items: [
          { name: "Yarchagumba", prices: { "60ml": 955, "180ml": 2855, "750ml": 11880 } },
          { name: "Nepse Bulls", prices: { "60ml": 425, "180ml": 1270, "750ml": 5295 } },
          { name: "J89 Double Wood", prices: { "60ml": 400, "180ml": 1170, "750ml": 4860 } },
          { name: "Old Durbar Black Chimney", prices: { "60ml": 340, "180ml": 1010, "750ml": 4205 } },
          { name: "Old Durbar Regular", prices: { "60ml": 265, "180ml": 780, "750ml": 3230 } },
          { name: "J89 Single Malt", prices: { "60ml": 265, "180ml": 780, "750ml": 3240 } },
          { name: "Governer", prices: { "60ml": 245, "180ml": 725, "750ml": 3020 } },
          { name: "Signature Premier Red", prices: { "60ml": 245, "180ml": 725, "750ml": 3000 } },
          { name: "Signature Rare Green", prices: { "60ml": 225, "180ml": 670, "750ml": 2790 } },
          { name: "Gurkhas & Guns", prices: { "60ml": 275, "180ml": 810, "750ml": 3370 } },
          { name: "Kala Patthar", prices: { "60ml": 795, "180ml": 795, "750ml": 3305 } }
        ]
      },
      {
        title: "Imported Vodka (30ml / 200ml / Bottle)",
        items: [
          { name: "Ciroc Ultra Premium Regular", prices: { "30ml": 430, "200ml": 2850, "Bottle": 14050 } },
          { name: "Ketel One", prices: { "30ml": 345, "200ml": 2055, "Bottle": 10265 } },
          { name: "Absolut Regular Vodka", prices: { "30ml": 220, "200ml": 1440, "Bottle": 7185 } }
        ]
      },
      {
        title: "Domestic Vodka (60ml / 180ml / 750ml)",
        items: [
          { name: "Ruslan", prices: { "60ml": 220, "180ml": 645, "750ml": 2590 } },
          { name: "Nude", prices: { "60ml": 215, "180ml": 635, "750ml": 2585 } },
          { name: "Yeti", prices: { "60ml": 215, "180ml": 635, "750ml": 2585 } },
          { name: "Smirnoff", prices: { "60ml": 215, "180ml": 635, "750ml": 2585 } },
          { name: "8848", prices: { "60ml": 210, "180ml": 615, "750ml": 2525 } }
        ]
      },
      {
        title: "Gin (Imported 30ml/200ml/Bt & Domestic 60ml/180ml/750ml)",
        items: [
          { name: "Tanqueray London Dry (Imp)", prices: { "30ml": 380, "200ml": 2365, "Bottle": 8885 } },
          { name: "Gordon's London Dry (Imp)", prices: { "30ml": 315, "200ml": 1945, "Bottle": 7300 } },
          { name: "Snowman (Dom)", prices: { "60ml": 230, "180ml": 680, "750ml": 2810 } }
        ]
      },
      {
        title: "Rum (Imported 30ml/200ml/Bt & Domestic 60ml/180ml/750ml)",
        items: [
          { name: "Captain Morgan Spiced Gold (Imp)", prices: { "30ml": 255, "200ml": 1490, "Bottle": 7460 } },
          { name: "Captain Morgan Black (Imp)", prices: { "30ml": 240, "200ml": 1470, "Bottle": 7345 } },
          { name: "Khukuri Rum (Dom)", prices: { "60ml": 200, "180ml": 590, "750ml": 2430 } },
          { name: "Khukuri White (Dom)", prices: { "60ml": 230, "180ml": 640, "750ml": 2650 } },
          { name: "Khukuri Spiced (Dom)", prices: { "60ml": 230, "180ml": 640, "750ml": 2650 } }
        ]
      },
      {
        title: "Shots",
        items: [
          { name: "Lamborghini Fire (Crown Special)", price: 2500 },
          { name: "Baileys Original Irish Cream", price: 680 },
          { name: "Tequila Margarita (Gold/Silver)", price: 620 },
          { name: "Tequila Agavita (Gold/Silver)", price: 580 },
          { name: "B-52", price: 600 },
          { name: "Jagerbomb", price: 800 },
          { name: "Kamikaze", price: 600 },
          { name: "Brain Hemorrhage", price: 600 }
        ]
      },
      {
        title: "Domestic Spirits (Glass / Bottle)",
        items: [
          { name: "Aroma", prices: { "Glass": 220, "Bottle": 1123 } },
          { name: "King's Hills", prices: { "Glass": 180, "Bottle": 1050 } },
          { name: "Big Master", prices: { "Glass": 175, "Bottle": 1040 } },
          { name: "Canvas", prices: { "Glass": 175, "Bottle": 1040 } }
        ]
      },
      {
        title: "Cocktails & Mocktails",
        note: "Owner confirmation needed: verify mocktail items and details",
        items: [
          { name: "Long Island Iced Tea", price: 750 },
          { name: "New York Sour", price: 725 },
          { name: "Mojito", price: 700 },
          { name: "Bullfrog", price: 700 },
          { name: "Cosmopolitan", price: 700 },
          { name: "Pinacolada", price: 680 },
          { name: "Margarita (Frozen/Normal, fruit options)", price: 650 },
          { name: "Old Fashion", price: 600 },
          {
            name: "Mocktails Selection (confirm prices with owner)",
            prices: { Price: "Confirm" },
            description: "Virgin Pina Colada · Virgin Mojito · Mint Lemonade · Blue Tornado · Cinderella · Virgin Teddy · Hello Hydrate · Blue Angel · Long Angel · Bubble Blitz · Mock Moist"
          }
        ]
      },
      {
        title: "Beer, Espresso & Soft Drinks",
        note: "Owner confirmation needed: verify draught beers & espresso pricing details",
        items: [
          { name: "Carlsberg (Bottle)", price: 670 },
          { name: "Tuborg (Bottle)", price: 580 },
          { name: "Barahsinghe (Bottle)", price: 560 },
          { name: "Gorkha Premium (Bottle)", price: 530 },
          { name: "Gorkha Strong (Bottle)", price: 510 },
          {
            name: "Draught Beer Selection (confirm prices with owner)",
            prices: { Price: "Confirm" },
            description: "Barahsinghe, Gorkha Craft, Nepal Ice Premium, Arna Light, Corona Extra, Sherpa IPA, Sherpa Khumbu, Sherpa Himalayan"
          },
          { name: "Old Durbar (Red, Bottle)", price: 3650 },
          { name: "Old Durbar (Blue, Bottle)", price: 4850 },
          { name: "Signature (Red, Bottle)", price: 3525 },
          { name: "Signature (Green, Bottle)", price: 3575 },
          { name: "8848 (Bottle)", price: 3420 },
          {
            name: "Hot Espresso Selection (confirm prices with owner)",
            prices: { Price: "Confirm" },
            description: "Ristretto · Doppio · Affogato"
          },
          { name: "Mineral Water (per bottle)", price: 40 }
        ]
      }
    ],
    items: []
  }
];
