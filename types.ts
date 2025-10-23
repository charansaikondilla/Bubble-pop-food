
export interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: Category;
}

export enum Category {
  MilkTea = "Milk Teas",
  FruitTea = "Fruit Teas",
  Toppings = "Toppings",
  Combos = "Combos",
  SpecialOffers = "Special Offers",
}

export interface Offer {
    title: string;
    code: string;
}

export interface Bubble {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
}
