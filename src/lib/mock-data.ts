import type { Product, Category } from '@/lib/types';

export const mockCategories: Category[] = [
  { id: 'cat_1', name: 'Snacks & Chips' },
  { id: 'cat_2', name: 'Biscuits & Bread' },
  { id: 'cat_3', name: 'Candies & Sweets' },
  { id: 'cat_4', name: 'Beverages' },
  { id: 'cat_5', name: 'Instant Noodles' },
  { id: 'cat_6', name: 'Canned Goods' },
  { id: 'cat_7', name: 'Cooking Essentials' },
  { id: 'cat_8', name: 'Rice' },
  { id: 'cat_9', name: 'Frozen Goods' },
  { id: 'cat_10', name: 'Personal Care & Hygiene' },
  { id: 'cat_11', name: 'Household Supplies' },
  { id: 'cat_12', name: 'Baby Products' },
  { id: 'cat_13', name: 'Cigarettes & Adult Items' },
  { id: 'cat_14', name: 'School Supplies' },
  { id: 'cat_15', name: 'Phone Load' },
];

export const mockProducts: Product[] = [
  // Snacks & Chips
  { id: 'prod_1', name: 'Piattos (small)', description: 'Hexagon-shaped potato crisps.', cost: 14, price: 17, stock: 100, category: 'Snacks & Chips', imageId: 'prod_img_1', barcode: '4800010123456' },
  { id: 'prod_2', name: 'Nova (small)', description: 'Multigrain snack.', cost: 15, price: 18, stock: 100, category: 'Snacks & Chips', imageId: 'prod_img_2', barcode: '4800010234567' },
  { id: 'prod_3', name: 'Roller Coaster (small)', description: 'Ring-shaped potato snack.', cost: 13, price: 16, stock: 100, category: 'Snacks & Chips', imageId: 'prod_img_3', barcode: '4800010345678' },
  { id: 'prod_4', name: 'Mang Juan Chicharon', description: 'Vegetarian chicharon.', cost: 11, price: 13, stock: 100, category: 'Snacks & Chips', imageId: 'prod_img_4', barcode: '4800010456789' },
  { id: 'prod_5', name: 'Ding Dong Mixed Nuts (small)', description: 'Assorted nuts and crackers.', cost: 12, price: 15, stock: 100, category: 'Snacks & Chips', imageId: 'prod_img_5', barcode: '4800010567890' },
  { id: 'prod_6', name: 'Mr. Chips (small)', description: 'Crunchy corn chips.', cost: 13, price: 16, stock: 100, category: 'Snacks & Chips', imageId: 'prod_img_6', barcode: '4800010678901' },
  { id: 'prod_7', name: 'Choco Mucho', description: 'Chocolate-coated wafer bar.', cost: 17, price: 20, stock: 100, category: 'Snacks & Chips', imageId: 'prod_img_7', barcode: '4800010789012' },
  { id: 'prod_8', name: 'Presto Cream Sandwich', description: 'Cream-filled cookies.', cost: 8, price: 10, stock: 100, category: 'Snacks & Chips', imageId: 'prod_img_8', barcode: '4800010890123' },
  { id: 'prod_9', name: 'Magic Creams', description: 'Cream-filled crackers.', cost: 6, price: 8, stock: 100, category: 'Snacks & Chips', imageId: 'prod_img_9', barcode: '4800010901234' },
  { id: 'prod_10', name: 'Cheese Ring (small)', description: 'Cheesy corn rings.', cost: 12, price: 15, stock: 100, category: 'Snacks & Chips', imageId: 'prod_img_10', barcode: '4800011012345' },
  // Biscuits & Bread
  { id: 'prod_11', name: 'SkyFlakes (1 pack)', description: 'Plain crackers.', cost: 7, price: 9, stock: 100, category: 'Biscuits & Bread', imageId: 'prod_img_11', barcode: '4800020123456' },
  { id: 'prod_12', name: 'Fita (1 pack)', description: 'Round crackers.', cost: 6, price: 8, stock: 100, category: 'Biscuits & Bread', imageId: 'prod_img_12', barcode: '4800020234567' },
  { id: 'prod_13', name: 'Rebisco Sandwich', description: 'Cream-filled crackers.', cost: 7, price: 9, stock: 100, category: 'Biscuits & Bread', imageId: 'prod_img_13', barcode: '4800020345678' },
  { id: 'prod_14', name: 'Magic Flakes (1 pack)', description: 'Flaky crackers.', cost: 6, price: 8, stock: 100, category: 'Biscuits & Bread', imageId: 'prod_img_14', barcode: '4800020456789' },
  { id: 'prod_15', name: 'Tiger Biscuit', description: 'Energy biscuits.', cost: 8, price: 10, stock: 100, category: 'Biscuits & Bread', imageId: 'prod_img_15', barcode: '4800020567890' },
  { id: 'prod_16', name: 'Gardenia Loaf (small)', description: 'Small loaf of white bread.', cost: 35, price: 42, stock: 20, category: 'Biscuits & Bread', imageId: 'prod_img_16', barcode: '4800020678901' },
  // Candies & Sweets
  { id: 'prod_17', name: 'White Rabbit (1pc)', description: 'Creamy milk candy.', cost: 0.5, price: 1, stock: 200, category: 'Candies & Sweets', imageId: 'prod_img_17', barcode: '4800030123456' },
  { id: 'prod_18', name: 'Mentos (roll small)', description: 'Mint-flavored chewy candy.', cost: 15, price: 18, stock: 50, category: 'Candies & Sweets', imageId: 'prod_img_18', barcode: '4800030234567' },
  { id: 'prod_19', name: 'XO Coffee Candy (1pc)', description: 'Coffee-flavored hard candy.', cost: 0.5, price: 1, stock: 200, category: 'Candies & Sweets', imageId: 'prod_img_19', barcode: '4800030345678' },
  { id: 'prod_20', name: 'Cloud 9 (mini bar)', description: 'Mini chocolate bar.', cost: 8, price: 10, stock: 100, category: 'Candies & Sweets', imageId: 'prod_img_20', barcode: '4800030456789' },
  { id: 'prod_21', name: 'Chocnut (1pc)', description: 'Peanut milk chocolate.', cost: 2, price: 3, stock: 200, category: 'Candies & Sweets', imageId: 'prod_img_21', barcode: '4800030567890' },
  { id: 'prod_22', name: 'Potchi (small pack)', description: 'Strawberry cream gummy.', cost: 4, price: 6, stock: 100, category: 'Candies & Sweets', imageId: 'prod_img_22', barcode: '4800030678901' },
  { id: 'prod_23', name: 'Frutos Gummy Candy', description: 'Fruity gummy candy.', cost: 0.5, price: 1, stock: 200, category: 'Candies & Sweets', imageId: 'prod_img_23', barcode: '4800030789012' },
  // Beverages
  { id: 'prod_24', name: 'Coca-Cola (Solo)', description: 'A solo bottle of Coke.', cost: 16, price: 20, stock: 50, category: 'Beverages', imageId: 'prod_img_24', barcode: '4800040123456', variants: [{name: 'Regular', stock: 30}, {name: 'Zero', stock: 20}] },
  { id: 'prod_25', name: 'Sprite (Solo)', description: 'A solo bottle of Sprite.', cost: 16, price: 20, stock: 50, category: 'Beverages', imageId: 'prod_img_25', barcode: '4800040234567' },
  { id: 'prod_26', name: 'Royal (Solo)', description: 'A solo bottle of Royal.', cost: 16, price: 20, stock: 50, category: 'Beverages', imageId: 'prod_img_26', barcode: '4800040345678' },
  { id: 'prod_27', name: 'Tang (sachet)', description: 'Powdered orange juice.', cost: 15, price: 18, stock: 100, category: 'Beverages', imageId: 'prod_img_27', barcode: '4800040456789' },
  { id: 'prod_28', name: 'Nestea (sachet)', description: 'Powdered iced tea.', cost: 15, price: 18, stock: 100, category: 'Beverages', imageId: 'prod_img_28', barcode: '4800040567890' },
  { id: 'prod_29', name: 'Milo (sachet)', description: 'Chocolate malt drink mix.', cost: 8, price: 10, stock: 100, category: 'Beverages', imageId: 'prod_img_29', barcode: '4800040678901' },
  { id: 'prod_30', name: 'Energen (sachet)', description: 'Cereal drink.', cost: 8, price: 10, stock: 100, category: 'Beverages', imageId: 'prod_img_30', barcode: '4800040789012' },
  { id: 'prod_31', name: 'Wilkins (500ml)', description: 'Bottled distilled water.', cost: 16, price: 20, stock: 100, category: 'Beverages', imageId: 'prod_img_31', barcode: '4800040890123' },
  // Instant Noodles
  { id: 'prod_32', name: 'Lucky Me Pancit Canton', description: 'Instant pancit canton.', cost: 12, price: 15, stock: 100, category: 'Instant Noodles', imageId: 'prod_img_32', barcode: '4800050123456', variants: [{name: 'Original', stock: 40}, {name: 'Chilimansi', stock: 30}, {name: 'Kalamansi', stock: 30}] },
  { id: 'prod_33', name: 'Lucky Me Beef/Chicken', description: 'Instant noodle soup.', cost: 11, price: 14, stock: 100, category: 'Instant Noodles', imageId: 'prod_img_33', barcode: '4800050234567' },
  { id: 'prod_34', name: 'Nissin Cup Noodles', description: 'Instant cup noodles.', cost: 30, price: 35, stock: 40, category: 'Instant Noodles', imageId: 'prod_img_34', barcode: '4800050345678' },
  { id: 'prod_35', name: 'Payless Pancit Canton', description: 'Instant pancit canton.', cost: 10, price: 12, stock: 100, category: 'Instant Noodles', imageId: 'prod_img_35', barcode: '4800050456789' },
  // Canned Goods
  { id: 'prod_36', name: 'Argentina Corned Beef (175g)', description: 'Canned corned beef.', cost: 45, price: 50, stock: 50, category: 'Canned Goods', imageId: 'prod_img_36', barcode: '4800060123456' },
  { id: 'prod_37', name: 'Mega Sardines (155g)', description: 'Sardines in tomato sauce.', cost: 25, price: 30, stock: 50, category: 'Canned Goods', imageId: 'prod_img_37', barcode: '4800060234567' },
  { id: 'prod_38', name: '555 Sardines', description: 'Sardines in tomato sauce.', cost: 20, price: 25, stock: 50, category: 'Canned Goods', imageId: 'prod_img_38', barcode: '4800060345678' },
  { id: 'prod_39', name: 'Century Tuna (flake)', description: 'Tuna flakes in oil.', cost: 35, price: 40, stock: 50, category: 'Canned Goods', imageId: 'prod_img_39', barcode: '4800060456789', variants: [{name: 'in Oil', stock: 25}, {name: 'Hot & Spicy', stock: 25}] },
  // Cooking Essentials
  { id: 'prod_40', name: 'Silver Swan Soy Sauce (250ml)', description: 'Filipino soy sauce.', cost: 15, price: 18, stock: 50, category: 'Cooking Essentials', imageId: 'prod_img_40', barcode: '4800070123456' },
  { id: 'prod_41', name: 'Datu Puti Vinegar (250ml)', description: 'Cane vinegar.', cost: 15, price: 18, stock: 50, category: 'Cooking Essentials', imageId: 'prod_img_41', barcode: '4800070234567' },
  { id: 'prod_42', name: 'UFC Banana Ketchup (small)', description: 'Small banana ketchup.', cost: 10, price: 12, stock: 50, category: 'Cooking Essentials', imageId: 'prod_img_42', barcode: '4800070345678' },
  { id: 'prod_43', name: 'Minola Cooking Oil (sachet)', description: 'Sachet of cooking oil.', cost: 10, price: 12, stock: 50, category: 'Cooking Essentials', imageId: 'prod_img_43', barcode: '4800070456789' },
  // Personal Care & Hygiene
  { id: 'prod_44', name: 'Safeguard Soap (small)', description: 'Antibacterial soap.', cost: 16, price: 19, stock: 50, category: 'Personal Care & Hygiene', imageId: 'prod_img_44', barcode: '4800100123456' },
  { id: 'prod_45', name: 'Head & Shoulders Sachet', description: 'Anti-dandruff shampoo.', cost: 5, price: 7, stock: 100, category: 'Personal Care & Hygiene', imageId: 'prod_img_45', barcode: '4800100234567' },
];

export const getProducts = async (): Promise<Product[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100));
  return mockProducts;
};

export const getCategories = async (): Promise<Category[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100));
  return mockCategories;
}

// Store products in memory for add/edit functionality
let productsList = [...mockProducts];

export const createProduct = async (productData: Omit<Product, 'id' | 'imageId'>): Promise<Product> => {
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const newProduct: Product = {
    ...productData,
    id: `prod_${Date.now()}`,
    imageId: `prod_img_${Date.now()}`,
  };
  
  productsList.push(newProduct);
  return newProduct;
};

export const updateProduct = async (productId: string, productData: Partial<Omit<Product, 'id' | 'imageId'>>): Promise<Product> => {
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const index = productsList.findIndex(p => p.id === productId);
  if (index === -1) {
    throw new Error('Product not found');
  }
  
  productsList[index] = {
    ...productsList[index],
    ...productData,
  };
  
  return productsList[index];
};

export const deleteProduct = async (productId: string): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 100));
  productsList = productsList.filter(p => p.id !== productId);
};

// Override getProducts to use the in-memory list
export const getProducts = async (): Promise<Product[]> => {
  await new Promise(resolve => setTimeout(resolve, 100));
  return productsList;
};
