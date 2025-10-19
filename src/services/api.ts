// Use relative URL for production, localhost for development
const isProduction = window.location.hostname !== 'localhost';
const API_BASE_URL = isProduction ? '/api' : 'http://localhost:4000/api';

// Debug logging
console.log('API Configuration:', {
  hostname: window.location.hostname,
  isProduction,
  API_BASE_URL
});

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface ProductFilters {
  category?: string;
  subcategory?: string;
  search?: string;
  inStock?: boolean;
  featured?: boolean;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

class ApiService {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options.headers as any,
    };
    const res = await fetch(url, { ...options, headers });
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || 'خطا در ارتباط با سرور');
      return data;
    }
    // Fallback for HTML/text errors (e.g., proxy 413/404 serving HTML)
    const text = await res.text();
    const snippet = text.slice(0, 200);
    throw new Error(res.status === 413 ? 'حجم فایل زیاد است (413). اندازه تصویر را کاهش دهید.' : `پاسخ غیرمنتظره از سرور: ${snippet}`);
  }

  // Products
  async getProducts(filters: ProductFilters = {}) {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') params.append(k, String(v));
    });
    const qs = params.toString();
    return this.request<any[]>(`/products${qs ? `?${qs}` : ''}`);
  }

  async createProduct(payload: Record<string, any>, file?: File) {
    const form = new FormData();
    Object.entries(payload).forEach(([k, v]) => form.append(k, String(v)));
    if (file) form.append('image', file);
    const res = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      body: form,
    });
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || 'خطا در ایجاد محصول');
      return data as ApiResponse<any>;
    }
    const text = await res.text();
    const snippet = text.slice(0, 200);
    throw new Error(res.status === 413 ? 'حجم فایل زیاد است (413). اندازه تصویر را کاهش دهید.' : `پاسخ غیرمنتظره از سرور: ${snippet}`);
  }

  async updateProduct(id: string, payload: Record<string, any>, file?: File) {
    const form = new FormData();
    Object.entries(payload).forEach(([k, v]) => form.append(k, String(v)));
    if (file) form.append('image', file);
    const res = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'PUT',
      body: form,
    });
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || 'خطا در به‌روزرسانی محصول');
      return data as ApiResponse<any>;
    }
    const text = await res.text();
    const snippet = text.slice(0, 200);
    throw new Error(res.status === 413 ? 'حجم فایل زیاد است (413). اندازه تصویر را کاهش دهید.' : `پاسخ غیرمنتظره از سرور: ${snippet}`);
  }

  async deleteProduct(id: string) {
    const res = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.message || 'خطا در حذف محصول');
    return data as ApiResponse<any>;
  }

  // Categories
  async getCategories() {
    return this.request<any[]>(`/categories`);
  }
}

export const apiService = new ApiService();


