export type MenuItem = {
  name: string;
  price: number;
  description: string;
};

export type Restaurant = {
  slug: string;
  name: string;
  discount: string;
  img: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  minOrder: number;
  menu: MenuItem[];
};


export const restaurants: Restaurant[] = [
  {
    slug: "karachi-bites",
    name: "Karachi Bites",
    discount: "Up to 20% off",
    img: "/Assets/karachi bites.jpg",
    cuisine: "Pakistani, BBQ",
    rating: 4.5,
    deliveryTime: "25–35 min",
    minOrder: 500,
    menu: [
      { name: "Chicken Karahi", price: 850, description: "Tender chicken cooked in spicy tomato gravy" },
      { name: "Beef Seekh Kebab (6 pcs)", price: 650, description: "Juicy minced beef kebabs off the grill" },
      { name: "Mutton Biryani", price: 750, description: "Fragrant basmati rice with slow-cooked mutton" },
      { name: "Nihari", price: 900, description: "Slow-cooked beef shank stew, Karachi style" },
      { name: "Naan (2 pcs)", price: 80, description: "Freshly baked tandoor naan" },
      { name: "Raita", price: 120, description: "Chilled yogurt with cucumber and mint" },
    ],
  },
  {
    slug: "hasnain-pakwan-centre",
    name: "Hasnain Pakwan Centre",
    discount: "Up to 15% off",
    img: "/Assets/Hasnain Pakwan Centre.jfif",
    cuisine: "Pakistani, Breakfast",
    rating: 4.3,
    deliveryTime: "20–30 min",
    minOrder: 300,
    menu: [
      { name: "Halwa Puri (2 pcs)", price: 350, description: "Crispy puri with sweet halwa and chana" },
      { name: "Channay", price: 200, description: "Spiced chickpeas, a pakwan classic" },
      { name: "Aloo Ki Bhujia", price: 180, description: "Spiced potato curry" },
      { name: "Lassi (Large)", price: 150, description: "Cold sweet yogurt drink" },
      { name: "Samosa (4 pcs)", price: 160, description: "Crispy fried pastry with spiced filling" },
      { name: "Chai", price: 80, description: "Doodh patti chai, strong and sweet" },
    ],
  },
  {
    slug: "nice-bakers-sweets",
    name: "Nice Bakers & Sweets",
    discount: "Up to 5% off",
    img: "/Assets/Nice Bakers & Sweets.jfif",
    cuisine: "Bakery, Sweets, Desserts",
    rating: 4.6,
    deliveryTime: "15–25 min",
    minOrder: 400,
    menu: [
      { name: "Gulab Jamun (6 pcs)", price: 280, description: "Soft milk dumplings soaked in rose syrup" },
      { name: "Chocolate Cake (slice)", price: 350, description: "Rich moist chocolate sponge" },
      { name: "Kheer", price: 220, description: "Creamy rice pudding with cardamom" },
      { name: "Croissant", price: 180, description: "Buttery flaky pastry, baked fresh" },
      { name: "Barfi (250g)", price: 450, description: "Classic milk fudge with pistachios" },
      { name: "Fruit Tart", price: 320, description: "Custard tart topped with seasonal fruits" },
    ],
  },
  {
    slug: "wallstreet-pizza",
    name: "Wallstreet Pizza",
    discount: "Up to 20% off",
    img: "/Assets/Wallstreet Pizza.jfif",
    cuisine: "Pizza, Fast Food",
    rating: 4.2,
    deliveryTime: "30–45 min",
    minOrder: 600,
    menu: [
      { name: "Margherita (Medium)", price: 750, description: "Classic tomato sauce with mozzarella" },
      { name: "BBQ Chicken (Large)", price: 1200, description: "Smoky BBQ sauce, grilled chicken, onions" },
      { name: "Pepperoni (Medium)", price: 950, description: "Loaded with premium pepperoni slices" },
      { name: "Garlic Bread (4 pcs)", price: 280, description: "Toasted with garlic butter and herbs" },
      { name: "Pasta Arabiata", price: 550, description: "Penne in spicy tomato sauce" },
      { name: "Soft Drink (500ml)", price: 120, description: "Chilled Pepsi, 7UP, or Mirinda" },
    ],
  },
  {
    slug: "peshawari-ice-cream",
    name: "Peshawari Ice Cream",
    discount: "Up to 10% off",
    img: "/Assets/Peshawar.jfif",
    cuisine: "Ice Cream, Desserts",
    rating: 4.7,
    deliveryTime: "20–30 min",
    minOrder: 250,
    menu: [
      { name: "Qulfi (2 pcs)", price: 200, description: "Traditional creamy frozen dessert with saffron" },
      { name: "Mango Ice Cream (3 scoops)", price: 280, description: "Fresh Sindhri mango flavour" },
      { name: "Faluda (Large)", price: 350, description: "Rose milk with vermicelli, jelly and ice cream" },
      { name: "Chocolate Sundae", price: 320, description: "Vanilla scoops with hot chocolate fudge" },
      { name: "Mixed Fruit Ice Cream", price: 260, description: "Seasonal fruits blended into creamy ice cream" },
      { name: "Pistachio Qulfi", price: 240, description: "Rich pistachio flavoured frozen kulfi" },
    ],
  },
  {
    slug: "malik-agha-piyala-hotel",
    name: "Malik Agha Piyala Hotel",
    discount: "Up to 5% off",
    img: "/Assets/Malik Agha Piyala Hotel.jfif",
    cuisine: "Pakistani, Desi",
    rating: 4.1,
    deliveryTime: "25–40 min",
    minOrder: 400,
    menu: [
      { name: "Daal Chawal", price: 320, description: "Slow-cooked lentils with steamed basmati rice" },
      { name: "Chicken Pulao", price: 650, description: "Aromatic rice cooked with whole spices and chicken" },
      { name: "Sabzi (Seasonal)", price: 280, description: "Fresh seasonal vegetables stir-fried with spices" },
      { name: "Roti (4 pcs)", price: 100, description: "Soft whole wheat flatbread" },
      { name: "Lassi (500ml)", price: 180, description: "Sweet or salted yogurt drink" },
      { name: "Achar Gosht", price: 850, description: "Tender mutton in tangy pickle masala" },
    ],
  },
  {
    slug: "bite-bliss",
    name: "Bite & Bliss",
    discount: "Up to 10% off",
    img: "/Assets/Bite & Bliss.jfif",
    cuisine: "Burgers, Sandwiches, Wraps",
    rating: 4.4,
    deliveryTime: "20–35 min",
    minOrder: 500,
    menu: [
      { name: "Classic Beef Burger", price: 550, description: "Juicy beef patty with lettuce, tomato, pickles" },
      { name: "Crispy Chicken Burger", price: 480, description: "Fried chicken fillet with coleslaw and mayo" },
      { name: "Club Sandwich", price: 420, description: "Triple-decker with chicken, egg, and veggies" },
      { name: "Zinger Wrap", price: 400, description: "Spicy zinger strip in a soft tortilla wrap" },
      { name: "Loaded Fries", price: 350, description: "Crispy fries with cheese sauce and jalapeños" },
      { name: "Milkshake (400ml)", price: 300, description: "Chocolate, vanilla, or strawberry" },
    ],
  },
  {
    slug: "pizza-fresca",
    name: "Pizza Fresca",
    discount: "Up to 15% off",
    img: "/Assets/Pizza Fresca.jfif",
    cuisine: "Italian, Pizza, Pasta",
    rating: 4.5,
    deliveryTime: "30–45 min",
    minOrder: 700,
    menu: [
      { name: "Fresca Special (Large)", price: 1350, description: "Signature pizza with 5 toppings of your choice" },
      { name: "Quattro Formaggi (Medium)", price: 1050, description: "Four-cheese pizza on thin crispy base" },
      { name: "Spaghetti Bolognese", price: 680, description: "Classic meat sauce pasta, slow-cooked" },
      { name: "Penne Alfredo", price: 620, description: "Creamy white sauce pasta with mushrooms" },
      { name: "Bruschetta (4 pcs)", price: 320, description: "Toasted bread with tomato, basil, olive oil" },
      { name: "Tiramisu", price: 380, description: "Italian coffee dessert with mascarpone cream" },
    ],
  },
];

export function getRestaurantBySlug(slug: string): Restaurant | undefined {
  return restaurants.find((r) => r.slug === slug);
}
