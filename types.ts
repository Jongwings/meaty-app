
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  weight: string;
  imageUrl: string;
  categoryId: number;
}

export interface Category {
  id: number;
  name: string;
  imageUrl: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface LandingPageContent {
  heroTitle: string;
  heroSubtitle: string;
  featuredProductIds: number[];
}

export type OrderStatus = 'Pending' | 'Processing' | 'Shipped' | 'Completed' | 'Cancelled';

export type PaymentMethod = 'Credit Card' | 'UPI' | 'COD';

export interface CustomerDetails {
  name: string;
  address: string;
  phone: string;
}

export interface Order {
  id: string;
  customer: CustomerDetails;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  orderDate: string;
  userId: number | null;
  paymentMethod: PaymentMethod;
  paymentStatus: 'Paid' | 'Pending';
}

export interface User {
  id: number;
  email: string;
  password?: string; // Should not be sent to frontend in real app
}

export interface AuthContextType {
  currentUser: User | null;
  login: (email: string, pass: string) => Promise<User>;
  signup: (email: string, pass: string) => Promise<User>;
  logout: () => void;
  isLoading: boolean;
}

export interface ShopContextType {
  products: Product[];
  categories: Category[];
  cart: CartItem[];
  orders: Order[];
  landingPageContent: LandingPageContent;
  isLoading: boolean;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  updateLandingPageContent: (newContent: LandingPageContent) => Promise<void>;
  addProduct: (newProductData: Omit<Product, 'id' | 'categoryId'> & { categoryId: number }) => Promise<void>;
  updateProduct: (updatedProduct: Product) => Promise<void>;
  deleteProduct: (productId: number) => Promise<void>;
  placeOrder: (customerDetails: CustomerDetails, paymentMethod: PaymentMethod) => Promise<Order>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
}
