
export interface Product {
    id: string;
    name: string;
    description: string;
    shortDescription?: string;
    price: number;
    image: string;
    category: string;
    featured?: boolean;
    inStock: boolean;
    material: string;
    width: string;
    weight: string;
    colors?: string[];
    sizes?: string[];
  }
  
  export interface Category {
    id: string;
    name: string;
    description: string;
    image: string;
  }
  
  export interface CartItem {
    product: Product;
    quantity: number;
  }
  
  export interface ContactForm {
    name: string;
    email: string;
    message: string;
  }
  