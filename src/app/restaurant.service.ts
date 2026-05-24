import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface Product {
  id: number;
  name: string | null;
  price: number;
  image: string | null;
  vegeterian: boolean;
  nuts: boolean;
  spiciness: number;
  categoryId: number;
}

export interface Category {
  id: number;
  name: string | null;
}

export interface BasketItemRequest {
  quantity: number;
  price: number;
  productId: number;
}

export interface BasketItem {
  id?: number;
  quantity: number;
  price: number;
  productId?: number;
  product: Product | null;
}

@Injectable({
  providedIn: 'root',
})
export class RestaurantService {
  private apiUrl = 'https://restaurant.stepprojects.ge/api';

  private productsCache: Product[] = [];
  private categoriesCache: Category[] = [];

  constructor(private http: HttpClient) {}

  getAllProducts(): Observable<Product[]> {
    if (this.productsCache.length > 0) {
      return new Observable<Product[]>((observer) => {
        observer.next(this.productsCache);
        observer.complete();
      });
    }

    const url = `${this.apiUrl}/Products/GetAll`;
    return this.http.get<Product[]>(url).pipe(tap((data) => (this.productsCache = data)));
  }

  getFilteredProducts(
    vegeterian?: boolean,
    nuts?: boolean,
    spiciness?: number,
    categoryId?: number,
  ): Observable<Product[]> {
    let params = new HttpParams();

    if (vegeterian !== undefined) params = params.set('vegeterian', vegeterian);
    if (nuts !== undefined) params = params.set('nuts', nuts);
    if (spiciness !== undefined) params = params.set('spiciness', spiciness);
    if (categoryId !== undefined) params = params.set('categoryId', categoryId);

    return this.http.get<Product[]>(`${this.apiUrl}/Products/GetFiltered`, { params });
  }

  getAllCategories(): Observable<Category[]> {
    if (this.categoriesCache.length > 0) {
      return new Observable<Category[]>((observer) => {
        observer.next(this.categoriesCache);
        observer.complete();
      });
    }

    const url = `${this.apiUrl}/Categories/GetAll`;
    return this.http.get<Category[]>(url).pipe(tap((data) => (this.categoriesCache = data)));
  }

  getCategory(id: number): Observable<Category> {
    const url = `${this.apiUrl}/Categories/GetCategory/${id}`;
    return this.http.get<Category>(url);
  }

  getBasket(): Observable<BasketItem[]> {
    const url = `${this.apiUrl}/Baskets/GetAll`;
    return this.http.get<BasketItem[]>(url);
  }

  addToBasket(product: BasketItemRequest): Observable<any> {
    const url = `${this.apiUrl}/Baskets/AddToBasket`;
    return this.http.post(url, product);
  }

  updateBasket(product: BasketItemRequest): Observable<any> {
    const url = `${this.apiUrl}/Baskets/UpdateBasket`;
    return this.http.put(url, product);
  }

  deleteFromBasket(id: number): Observable<any> {
    const url = `${this.apiUrl}/Baskets/DeleteProduct/${id}`;
    return this.http.delete(url);
  }

  clearCache(): void {
    this.productsCache = [];
    this.categoriesCache = [];
  }
}
