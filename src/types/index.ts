export const categories = ['Main Dishes', 'Appetizers', 'Salads', 'Desserts', 'Drinks'] as const
export type Category = (typeof categories)[number]

export interface Meal {
  id: number
  name: string
  category: Category
  description: string
  ingredients: string[]
  price: number
  image: string
  available: boolean
  rating: number
}
export interface CartItem { meal: Meal; quantity: number }
export interface Order {
  number: string
  date: string
  lines: { name: string; price: number; quantity: number }[]
  total: number
}
export const money = (n: number) => `$${n.toFixed(2)}`
