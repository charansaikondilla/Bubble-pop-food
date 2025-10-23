
import { Product, Category, Offer } from './types';

export const CATEGORIES: Category[] = [
  Category.MilkTea,
  Category.FruitTea,
  Category.Toppings,
  Category.Combos,
  Category.SpecialOffers,
];

export const PRODUCTS: Product[] = [
  // Milk Teas
  {
    id: 1,
    name: "Classic Pearl Milk Tea",
    description: "The original classic. Rich black tea with creamy milk and chewy tapioca pearls.",
    price: "₹180",
    image: "https://picsum.photos/id/1060/200/200",
    category: Category.MilkTea,
  },
  {
    id: 2,
    name: "Taro Dream",
    description: "A sweet and nutty taro flavor blended into a smooth and creamy milk tea.",
    price: "₹220",
    image: "https://picsum.photos/id/102/200/200",
    category: Category.MilkTea,
  },
  {
    id: 3,
    name: "Okinawa Brown Sugar",
    description: "Roasted brown sugar syrup gives this tea a deep, caramelized flavor.",
    price: "₹210",
    image: "https://picsum.photos/id/211/200/200",
    category: Category.MilkTea,
  },
  // Fruit Teas
  {
    id: 4,
    name: "Mango Passion Fruit Tea",
    description: "A tropical explosion of sweet mango and tangy passion fruit with a green tea base.",
    price: "₹200",
    image: "https://picsum.photos/id/1080/200/200",
    category: Category.FruitTea,
  },
  {
    id: 5,
    name: "Strawberry Bliss",
    description: "Fresh strawberry puree mixed with fragrant jasmine green tea for a refreshing kick.",
    price: "₹190",
    image: "https://picsum.photos/id/1082/200/200",
    category: Category.FruitTea,
  },
  {
    id: 6,
    name: "Lychee Crystal Tea",
    description: "Elegant and sweet lychee flavor combined with our signature tea and crystal boba.",
    price: "₹230",
    image: "https://picsum.photos/id/312/200/200",
    category: Category.FruitTea,
  },
  // Toppings
  {
    id: 7,
    name: "Classic Tapioca Pearls",
    description: "Chewy, sweet, and absolutely essential for the perfect bubble tea experience.",
    price: "+₹30",
    image: "https://picsum.photos/id/431/200/200",
    category: Category.Toppings,
  },
  {
    id: 8,
    name: "Crystal Boba",
    description: "A less sweet, jelly-like alternative to tapioca with a satisfying chew.",
    price: "+₹40",
    image: "https://picsum.photos/id/30/200/200",
    category: Category.Toppings,
  },
  // Combos
  {
    id: 9,
    name: "Couple's Delight",
    description: "One Classic Pearl Milk Tea and one Mango Passion Fruit Tea. Perfect for two!",
    price: "₹350",
    image: "https://picsum.photos/id/129/200/200",
    category: Category.Combos,
  },
  // Special Offers
  {
    id: 10,
    name: "Tea of the Week",
    description: "Get 20% off our Taro Dream this week only. Don't miss out!",
    price: "₹176",
    image: "https://picsum.photos/id/102/200/200",
    category: Category.SpecialOffers,
  },
];

export const GAME_OFFERS: Offer[] = [
    { title: "10% Off Any Large Milk Tea!", code: "POP10" },
    { title: "Free Topping With Any Order!", code: "FREETOP" },
    { title: "Buy 1 Get 1 on any Fruit Tea!", code: "BOGOPOP" },
    { title: "Free Delivery via Swiggy!", code: "POPNSHIP" },
    { title: "₹50 Off Your Next Order!", code: "POP50" },
];
