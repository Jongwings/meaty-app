
import type { Product, Category, LandingPageContent, Order, OrderStatus, CustomerDetails, CartItem, User, PaymentMethod } from '../types';
import { PRODUCTS, CATEGORIES, DEFAULT_LANDING_CONTENT } from '../constants';

// --- LOCALSTORAGE DATABASE ---
const DB_KEY = 'meaty_database';

interface Database {
  products: Product[];
  categories: Category[];
  landingContent: LandingPageContent;
  orders: Order[];
  users: User[];
}

// Initialize database from localStorage or use defaults
const getDb = (): Database => {
  try {
    const rawDb = localStorage.getItem(DB_KEY);
    if (rawDb) {
      const db = JSON.parse(rawDb);
      // Ensure all keys exist
      return {
        products: db.products || [...PRODUCTS],
        categories: db.categories || [...CATEGORIES],
        landingContent: db.landingContent || {...DEFAULT_LANDING_CONTENT},
        orders: db.orders || [],
        users: db.users || [],
      };
    }
  } catch (error) {
    console.error("Could not parse DB from localStorage", error);
  }
  
  // Default initial data
  const defaultDb: Database = {
    products: [...PRODUCTS],
    categories: [...CATEGORIES],
    landingContent: {...DEFAULT_LANDING_CONTENT},
    orders: [],
    users: [],
  };
  localStorage.setItem(DB_KEY, JSON.stringify(defaultDb));
  return defaultDb;
};

const saveDb = (db: Database) => {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
};


const SIMULATED_DELAY = 500; // increased slightly to feel like a real transaction

// Helper to simulate network latency
const simulateApi = <T>(data: T): Promise<T> => {
    return new Promise(resolve => {
        setTimeout(() => {
            // Deep copy to prevent direct state mutation
            resolve(JSON.parse(JSON.stringify(data))); 
        }, SIMULATED_DELAY);
    });
};

// --- USER API ---
export const signup = (email: string, password: string):Promise<User> => {
    const db = getDb();
    const existingUser = db.users.find(u => u.email === email);
    if (existingUser) {
        throw new Error("User with this email already exists.");
    }
    const newUser: User = {
        id: Date.now(),
        email,
        password, // In a real app, this should be hashed
    };
    db.users.push(newUser);
    saveDb(db);
    const { password: _, ...userWithoutPassword } = newUser;
    return simulateApi(userWithoutPassword);
}

export const login = (email: string, password: string):Promise<User> => {
    const db = getDb();
    const user = db.users.find(u => u.email === email && u.password === password);
    if (!user) {
        throw new Error("Invalid email or password.");
    }
    const { password: _, ...userWithoutPassword } = user;
    return simulateApi(userWithoutPassword);
}


// --- PRODUCT API ---
export const fetchProducts = (): Promise<Product[]> => simulateApi(getDb().products);
export const fetchCategories = (): Promise<Category[]> => simulateApi(getDb().categories);

export const addProduct = (newProductData: Omit<Product, 'id'>): Promise<Product> => {
    const db = getDb();
    const newProduct: Product = {
        ...newProductData,
        id: Date.now(), // Simple unique ID
    };
    db.products.push(newProduct);
    saveDb(db);
    return simulateApi(newProduct);
};

export const updateProduct = (updatedProduct: Product): Promise<Product> => {
    const db = getDb();
    db.products = db.products.map(p => p.id === updatedProduct.id ? updatedProduct : p);
    saveDb(db);
    return simulateApi(updatedProduct);
};

export const deleteProduct = (productId: number): Promise<{ success: true }> => {
    const db = getDb();
    db.products = db.products.filter(p => p.id !== productId);
    saveDb(db);
    return simulateApi({ success: true });
};

// --- LANDING PAGE API ---
export const fetchLandingPageContent = (): Promise<LandingPageContent> => simulateApi(getDb().landingContent);
export const saveLandingPageContent = (newContent: LandingPageContent): Promise<LandingPageContent> => {
    const db = getDb();
    db.landingContent = newContent;
    saveDb(db);
    return simulateApi(db.landingContent);
};

// --- ORDER API ---
export const fetchOrders = (userId?: number): Promise<Order[]> => {
    const db = getDb();
    let userOrders = db.orders;

    if (userId) {
      // For customer view, get only their orders
      userOrders = db.orders.filter(order => order.userId === userId);
    }
    
    // Sort orders by date descending to show newest first
    const sortedOrders = [...userOrders].sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime());
    return simulateApi(sortedOrders);
};

export const createOrder = (customer: CustomerDetails, items: CartItem[], total: number, userId: number | null, paymentMethod: PaymentMethod): Promise<Order> => {
    const db = getDb();
    const newOrder: Order = {
        id: `ORD-${Date.now().toString().slice(-6)}`,
        customer,
        items,
        total,
        status: 'Pending',
        orderDate: new Date().toISOString(),
        userId,
        paymentMethod,
        paymentStatus: paymentMethod === 'COD' ? 'Pending' : 'Paid'
    };
    db.orders.unshift(newOrder); // Add to the beginning of the list
    saveDb(db);
    return simulateApi(newOrder);
};

export const updateOrderStatus = (orderId: string, status: OrderStatus): Promise<Order> => {
    const db = getDb();
    let updatedOrder: Order | undefined;
    db.orders = db.orders.map(order => {
        if (order.id === orderId) {
            updatedOrder = { ...order, status };
            // If completed and was COD, mark as paid
            if (status === 'Completed' && order.paymentMethod === 'COD') {
                updatedOrder.paymentStatus = 'Paid';
            }
            return updatedOrder;
        }
        return order;
    });
    if (!updatedOrder) {
        throw new Error("Order not found");
    }
    saveDb(db);
    return simulateApi(updatedOrder);
};
