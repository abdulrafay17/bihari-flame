export const categories = [
  "All",
  "Bihari Kabab",
  "Chicken",
  "Beef",
  "Platters",
  "Family Deals",
  "Drinks",
  "Extras",
];

export const menuItems = [
  {
    id: "bk-classic",
    name: "Bihari Kabab",
    category: "Bihari Kabab",
    price: 450,
    unit: "per skewer",
    description:
      "Our signature recipe. Thin-sliced beef marinated for 18 hours in roasted spices and papaya, then flame-grilled over charcoal until smoky and tender.",
    image:
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=800&auto=format&fit=crop",
    tag: "Bestseller",
  },
  {
    id: "bk-boti",
    name: "Chicken Bihari Boti",
    category: "Chicken",
    price: 380,
    unit: "per skewer",
    description:
      "Boneless chicken thigh cubes soaked in a Bihari-style yogurt and mustard oil marinade, char-grilled to a juicy, smoky finish.",
    image:
      "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=800&auto=format&fit=crop",
    tag: "Bestseller",
  },
  {
    id: "bk-beef",
    name: "Beef Bihari Kabab",
    category: "Beef",
    price: 480,
    unit: "per skewer",
    description:
      "Hand-pounded beef with our house spice blend, rested overnight and grilled low and slow for deep, smoky flavor.",
    image:
      "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=800&auto=format&fit=crop",
    tag: "Bestseller",
  },
  {
    id: "bk-platter",
    name: "Bihari Kabab Platter",
    category: "Platters",
    price: 1450,
    unit: "serves 2",
    description:
      "A generous platter of beef and chicken Bihari kababs, served with mint chutney, sliced onions, and fresh naan.",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop",
    tag: "Popular",
  },
  {
    id: "bk-family-box",
    name: "Family BBQ Box",
    category: "Family Deals",
    price: 3200,
    unit: "serves 5-6",
    description:
      "Our full spread for the table: beef and chicken Bihari kabab, seekh kabab, naan, salad, and raita. Built for family nights.",
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=800&auto=format&fit=crop",
    tag: "Best Value",
  },
  {
    id: "seekh-beef",
    name: "Beef Seekh Kabab",
    category: "Beef",
    price: 420,
    unit: "per skewer",
    description:
      "Minced beef hand-mixed with green chili, coriander, and warming spices, shaped on skewers and grilled over open flame.",
    image:
      "https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "chicken-malai",
    name: "Chicken Malai Boti",
    category: "Chicken",
    price: 400,
    unit: "per skewer",
    description:
      "A milder, creamier cousin of our Bihari boti, marinated in cream and mild spice for a soft, smoky bite.",
    image:
      "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "mixed-platter",
    name: "Mixed Grill Platter",
    category: "Platters",
    price: 1850,
    unit: "serves 3",
    description:
      "Beef Bihari kabab, chicken boti, and seekh kabab together on one sizzling platter with grilled vegetables.",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "party-box",
    name: "Party BBQ Box",
    category: "Family Deals",
    price: 5800,
    unit: "serves 10-12",
    description:
      "A large-format box for gatherings: mixed kababs, naan, salad, chutney, and raita, portioned for a full table of guests.",
    image:
      "https://images.unsplash.com/photo-1547424797-6c8d5a760d2b?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "kashmiri-chai",
    name: "Kashmiri Chai",
    category: "Drinks",
    price: 180,
    unit: "per cup",
    description: "A pink, creamy tea to balance the smoke and spice of the grill.",
    image:
      "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "soda",
    name: "Soft Drink",
    category: "Drinks",
    price: 120,
    unit: "330ml",
    description: "Chilled soft drinks to go with your order.",
    image:
      "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "naan",
    name: "Tandoori Naan",
    category: "Extras",
    price: 60,
    unit: "each",
    description: "Fresh, fluffy naan baked to order in our tandoor.",
    image:
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "raita",
    name: "Mint Raita",
    category: "Extras",
    price: 90,
    unit: "small bowl",
    description: "Cooling yogurt raita with fresh mint and roasted cumin.",
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=800&auto=format&fit=crop",
  },
];

export const bestSellers = menuItems.filter((item) => item.tag === "Bestseller");
