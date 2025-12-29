// Mock API functions with localStorage persistence
let productsData = null;

// Initialize products data
const initProductsData = () => {
  const savedProducts = localStorage.getItem('slooze_products');
  if (savedProducts) {
    productsData = JSON.parse(savedProducts);
  } else {
    // Default products if none exist
    productsData = [
      {
        id: 1,
        name: 'Coffee Beans',
        category: 'Beverages',
        quantity: 150,
        unit: 'kg',
        price: 15.99,
        status: 'In Stock'
      },
      {
        id: 2,
        name: 'Wheat Flour',
        category: 'Grains',
        quantity: 500,
        unit: 'kg',
        price: 8.99,
        status: 'In Stock'
      },
      {
        id: 3,
        name: 'Olive Oil',
        category: 'Oils',
        quantity: 75,
        unit: 'liters',
        price: 24.99,
        status: 'Low Stock'
      },
      {
        id: 4,
        name: 'Sugar',
        category: 'Sweeteners',
        quantity: 300,
        unit: 'kg',
        price: 6.99,
        status: 'In Stock'
      },
      {
        id: 5,
        name: 'Black Pepper',
        category: 'Spices',
        quantity: 45,
        unit: 'kg',
        price: 12.50,
        status: 'Low Stock'
      },
      {
        id: 6,
        name: 'Honey',
        category: 'Sweeteners',
        quantity: 120,
        unit: 'liters',
        price: 18.75,
        status: 'In Stock'
      }
    ];
    localStorage.setItem('slooze_products', JSON.stringify(productsData));
  }
  return productsData;
};

// Save products to localStorage
const saveProducts = (products) => {
  localStorage.setItem('slooze_products', JSON.stringify(products));
  productsData = products;
};

// Get products (with initialization)
const getProductsData = () => {
  if (!productsData) {
    return initProductsData();
  }
  return productsData;
};

export const loginAPI = async (credentials) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  if (credentials.email === 'manager@slooze.com' && credentials.password === 'password') {
    return {
      user: {
        id: 1,
        name: 'John Manager',
        email: 'manager@slooze.com',
        role: 'manager'
      },
      token: 'mock-jwt-token-manager'
    }
  }
  
  if (credentials.email === 'keeper@slooze.com' && credentials.password === 'password') {
    return {
      user: {
        id: 2,
        name: 'Jane Store Keeper',
        email: 'keeper@slooze.com',
        role: 'store_keeper'
      },
      token: 'mock-jwt-token-keeper'
    }
  }
  
  throw new Error('Invalid credentials')
}

export const getProducts = async () => {
  await new Promise(resolve => setTimeout(resolve, 300));
  const products = getProductsData();
  return [...products]; // Return a copy
}

export const addProduct = async (product) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const products = getProductsData();
  const newProduct = {
    ...product,
    id: Date.now(), // Generate unique ID
    quantity: Number(product.quantity),
    price: Number(product.price)
  };
  
  const updatedProducts = [newProduct, ...products]; // Add to beginning
  saveProducts(updatedProducts);
  
  return newProduct;
}

export const updateProduct = async (id, product) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const products = getProductsData();
  const index = products.findIndex(p => p.id === id);
  
  if (index === -1) {
    throw new Error('Product not found');
  }
  
  const updatedProduct = {
    ...products[index],
    ...product,
    id: id, // Ensure ID remains the same
    quantity: Number(product.quantity),
    price: Number(product.price)
  };
  
  products[index] = updatedProduct;
  saveProducts(products);
  
  return updatedProduct;
}

export const deleteProduct = async (id) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const products = getProductsData();
  const filteredProducts = products.filter(p => p.id !== id);
  saveProducts(filteredProducts);
  
  return { success: true }
}

export const getDashboardStats = async () => {
  await new Promise(resolve => setTimeout(resolve, 400));
  
  const products = getProductsData();
  
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
  
  return {
    totalProducts: products.length,
    lowStock: products.filter(p => p.status === 'Low Stock').length,
    totalValue: totalValue,
    monthlyGrowth: 12.5,
    totalCategories: new Set(products.map(p => p.category)).size,
    pendingOrders: 24,
    completedOrders: 156,
    revenue: 125430
  }
}

// Reset products to default (useful for testing)
export const resetProducts = () => {
  localStorage.removeItem('slooze_products');
  productsData = null;
  initProductsData();
}