import type { Category, Meal } from '../types'

// Sample values for this demo, not real customer reviews
const ratings = [4.7, 4.8, 4.6, 4.7, 4.5, 4.3, 4.5, 4.4, 4.4, 4.9, 4.6, 4.8, 4.5, 4.6, 4.7]

const meal = (id: number, name: string, category: Category, price: number, photo: string,
  description: string, ingredients: string, available = true): Meal => ({
  id, name, category, price, description, available, rating: ratings[id - 1],
  ingredients: ingredients.split(', '),
  image: `https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=1200&q=85`,
})

export const meals: Meal[] = [
  meal(1, 'Creamy Mushroom Pasta', 'Main Dishes', 12.5, '1621996346565-e3dbc646d9a9', 'Ribbons of pasta in a garlic cream sauce with browned mushrooms. Finished with parmesan and fresh parsley.', 'Pasta, Mushrooms, Cream, Garlic, Parmesan, Parsley'),
  meal(2, 'Classic Beef Burger', 'Main Dishes', 11, '1568901346375-23c9450c58cd', 'A seared beef patty on a toasted brioche bun with melted cheddar. Layered with crisp lettuce, tomato and our house sauce.', 'Beef patty, Brioche bun, Cheddar, Lettuce, Tomato, House sauce'),
  meal(3, 'Grilled Chicken Bowl', 'Main Dishes', 12, '1546069901-ba9599a7e63c', 'Charred chicken served over warm rice with cucumber, carrot and leafy greens. A tahini drizzle ties the bowl together.', 'Chicken, Rice, Cucumber, Carrot, Greens, Tahini'),
  meal(4, 'Margherita Pizza', 'Main Dishes', 10.5, '1574071318508-1cdbab80d002', 'A thin, blistered crust spread with tomato sauce and fresh mozzarella. Topped with basil leaves and olive oil.', 'Dough, Tomato sauce, Mozzarella, Basil, Olive oil'),
  meal(5, 'Crispy Chicken Tenders', 'Appetizers', 7.5, '1562967914-608f82629710', 'Chicken breast strips in a golden breadcrumb coating, crisp outside and juicy inside. Served with a honey mustard dip.', 'Chicken breast, Breadcrumbs, Egg, Honey, Mustard'),
  meal(6, 'Loaded Fries', 'Appetizers', 6.5, '1573080496219-bb080dd4f877', 'Crisp potato fries under melted cheddar, scattered with spring onion. A spoon of cool sour cream goes on top.', 'Potatoes, Cheddar, Spring onion, Sour cream', false),
  meal(7, 'Mediterranean Salad', 'Salads', 8.5, '1512621776951-a57141f2eefd', 'Leafy greens with chickpeas, ripe avocado and tomato. Dressed simply with lemon and olive oil.', 'Greens, Chickpeas, Avocado, Tomato, Lemon, Olive oil'),
  meal(8, 'Caesar Salad', 'Salads', 8, '1550304943-4f24f54ddde9', 'Crunchy romaine and toasted croutons under shaved parmesan. The classic dressing is made with egg, anchovy and lemon.', 'Romaine, Croutons, Parmesan, Egg, Anchovy, Lemon'),
  meal(9, 'Greek Salad', 'Salads', 8, '1540420773420-3366772f4999', 'Chunky cucumber, tomato and red onion with olives. Crowned with feta and a pinch of oregano.', 'Cucumber, Tomato, Red onion, Olives, Feta, Oregano'),
  meal(10, 'Chocolate Lava Cake', 'Desserts', 6.5, '1606313564200-e75d5e30476c', 'A warm dark chocolate cake with a soft, molten centre. Baked with butter and egg for a rich finish.', 'Dark chocolate, Butter, Egg, Sugar, Flour'),
  meal(11, 'New York Cheesecake', 'Desserts', 6, '1533134242443-d4fd215305ad', 'A dense, velvety cream cheese filling on a buttery biscuit base. Sweet with a gentle tang.', 'Cream cheese, Sugar, Egg, Biscuit, Butter'),
  meal(12, 'Tiramisu', 'Desserts', 6.5, '1571877227200-a0d98ea607e9', 'Ladyfingers soaked in espresso, layered with light mascarpone cream. Dusted with cocoa before serving.', 'Ladyfingers, Espresso, Mascarpone, Egg, Cocoa'),
  meal(13, 'Fresh Lemonade', 'Drinks', 3.5, '1621263764928-df1444c5e859', 'Lemons squeezed fresh and balanced with a little sugar. Served over ice with mint.', 'Lemon, Water, Sugar, Mint, Ice'),
  meal(14, 'Iced Matcha Latte', 'Drinks', 4.5, '1536256263959-770b48d82b0a', 'Stone-ground matcha whisked and poured over cold milk and ice. Lightly sweetened with honey.', 'Matcha, Milk, Ice, Honey'),
  meal(15, 'Fresh Orange Juice', 'Drinks', 4, '1600271886742-f049cd451bba', 'Whole oranges pressed to order for a bright, pulpy glass. Nothing is added.', 'Oranges'),
]

export const popularIds = [1, 2, 4, 10, 12, 14]
