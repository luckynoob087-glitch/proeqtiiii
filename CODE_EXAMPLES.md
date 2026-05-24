# Code Examples & Patterns 📚

This file shows common patterns used in the project that you'll see often.

---

## 1. Component Structure (Basic Template)

Every component file follows this pattern:

```typescript
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-component-name',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './component-name.component.html',
  styleUrls: ['./component-name.component.css']
})
export class ComponentNameComponent implements OnInit {
  
  // 1. Properties - store data
  myData: string = 'Hello';
  items: any[] = [];
  isLoading: boolean = true;

  constructor() {}

  // 2. ngOnInit - runs when component starts
  ngOnInit(): void {
    this.loadData();
  }

  // 3. Methods - do actions
  loadData(): void {
    // Load data here
  }
}
```

**What each part does:**
- **import** - Get functions we need
- **@Component** - Configure the component
- **standalone: true** - This component works alone
- **imports** - Which modules to use
- **templateUrl** - The HTML file
- **styleUrls** - The CSS file
- **Properties** - Data that changes
- **ngOnInit()** - Runs once when component loads
- **Methods** - Functions that do things

---

## 2. Using a Service to Get Data

### In Your Component:

```typescript
import { RestaurantService } from '../../restaurant.service';

export class MyComponent implements OnInit {
  products: any[] = [];
  isLoading = true;

  constructor(private restaurantService: RestaurantService) {}

  ngOnInit(): void {
    // Ask the service for data
    this.restaurantService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;  // Data arrived! Store it
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error:', error);  // Something went wrong
        this.isLoading = false;
      }
    });
  }
}
```

**Breaking it down:**
1. `this.restaurantService.getAllProducts()` - Ask API for data
2. `.subscribe()` - Wait for data to come back
3. `next:` - What to do when data arrives
4. `error:` - What to do if something fails

---

## 3. Conditional Display (ngIf)

```html
<!-- Show only if isLoading is TRUE -->
<div *ngIf="isLoading">
  Loading...
</div>

<!-- Show only if isLoading is FALSE -->
<div *ngIf="!isLoading">
  Data loaded!
</div>

<!-- Show only if items has items (length > 0) -->
<div *ngIf="items.length > 0">
  We have {{ items.length }} items
</div>

<!-- Show only if items is empty -->
<div *ngIf="items.length === 0">
  No items found
</div>
```

---

## 4. Looping Through Lists (ngFor)

```html
<!-- Loop through products array -->
<div *ngFor="let product of products">
  <h3>{{ product.name }}</h3>
  <p>{{ product.price }} ₾</p>
</div>

<!-- Loop with index -->
<div *ngFor="let product of products; let i = index">
  Item #{{ i + 1 }}: {{ product.name }}
</div>

<!-- Loop and track by ID (better performance) -->
<div *ngFor="let product of products; trackBy: trackByProductId">
  {{ product.name }}
</div>

<!-- Provide trackBy function in component -->
// trackByProductId(index: number, product: any): number {
//   return product.id;
// }
```

---

## 5. Two-Way Data Binding (ngModel)

```html
<!-- Text input -->
<input type="text" [(ngModel)]="userName">
<p>Hello {{ userName }}</p>

<!-- Checkbox -->
<input type="checkbox" [(ngModel)]="isVegetarian">
<p *ngIf="isVegetarian">Show vegetarian items</p>

<!-- Select dropdown -->
<select [(ngModel)]="selectedCategory">
  <option value="pizza">Pizza</option>
  <option value="pasta">Pasta</option>
</select>

<!-- Textarea -->
<textarea [(ngModel)]="comments"></textarea>
```

**In your TypeScript:**
```typescript
userName: string = '';
isVegetarian: boolean = false;
selectedCategory: string = 'pizza';
comments: string = '';
```

---

## 6. Handling User Actions (Click, Change, Submit)

```html
<!-- Button click -->
<button (click)="addToCart(product)">
  Add to Cart
</button>

<!-- Input change -->
<input type="text" (change)="onFilterChange()">

<!-- Form submission -->
<form (submit)="submitOrder()">
  <input type="text" name="name">
  <button type="submit">Submit</button>
</form>

<!-- Dropdown change -->
<select (change)="applyFilters()">
  <option>All</option>
  <option>Vegetarian</option>
</select>

<!-- Checkbox change -->
<input type="checkbox" (change)="applyFilters()">
```

**In your TypeScript:**
```typescript
addToCart(product: any): void {
  console.log('Added:', product);
  // Your code here
}

onFilterChange(): void {
  // Do something when filter changes
}

submitOrder(): void {
  // Handle form submission
}

applyFilters(): void {
  // Apply new filters
}
```

---

## 7. Creating Interfaces (Types)

```typescript
// Define what a Product looks like
interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  vegeterian: boolean;
  nuts: boolean;
  spiciness: number;
}

// Now use it in your code
products: Product[] = [];  // Array of Products

addToCart(product: Product): void {
  // TypeScript knows product.name, product.price, etc.
}
```

---

## 8. Working with Arrays

```typescript
// Add item to array
this.products.push(newProduct);

// Remove item from array
this.products = this.products.filter(p => p.id !== productId);

// Update item in array
this.products = this.products.map(p => 
  p.id === productId ? { ...p, quantity: newQuantity } : p
);

// Find one item
const product = this.products.find(p => p.id === productId);

// Get first item
const firstProduct = this.products[0];

// Get item count
const count = this.products.length;

// Calculate total
const total = this.products.reduce((sum, p) => sum + p.price, 0);

// Check if any item matches condition
const hasVegetarian = this.products.some(p => p.vegeterian);

// Check if all items match condition
const allCheap = this.products.every(p => p.price < 10);
```

---

## 9. API Calls in a Service

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MyService {
  private apiUrl = 'https://api.example.com/api';

  constructor(private http: HttpClient) {}

  // GET - retrieve data
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/products`);
  }

  // GET with parameters
  getFilteredProducts(category: string): Observable<Product[]> {
    return this.http.get<Product[]>(
      `${this.apiUrl}/products?category=${category}`
    );
  }

  // POST - create new data
  addProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(`${this.apiUrl}/products`, product);
  }

  // PUT - update existing data
  updateProduct(id: number, product: Product): Observable<Product> {
    return this.http.put<Product>(
      `${this.apiUrl}/products/${id}`,
      product
    );
  }

  // DELETE - remove data
  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/products/${id}`);
  }
}
```

---

## 10. Error Handling

```typescript
// In component
ngOnInit(): void {
  this.service.getProducts().subscribe({
    next: (data) => {
      console.log('Success!', data);
      this.products = data;
    },
    error: (error) => {
      console.error('Error occurred:', error);
      this.errorMessage = 'Failed to load products';
    },
    complete: () => {
      console.log('Request complete');
    }
  });
}
```

**HTML to show error:**
```html
<div *ngIf="errorMessage" class="error">
  {{ errorMessage }}
</div>
```

---

## 11. CSS Class Binding

```html
<!-- Always apply class -->
<div class="card">Regular class</div>

<!-- Apply class conditionally -->
<div [class.selected]="isSelected">
  Conditionally selected
</div>

<!-- Apply multiple classes based on conditions -->
<div [ngClass]="{ 
  'active': isActive, 
  'disabled': isDisabled,
  'highlighted': isHighlighted
}">
  Multiple classes
</div>
```

---

## 12. Style Binding

```html
<!-- Inline styles -->
<div [style.color]="textColor">
  Dynamic color
</div>

<!-- Multiple styles -->
<div [ngStyle]="{
  'background-color': backgroundColor,
  'font-size': fontSize + 'px',
  'border': borderWidth + 'px solid red'
}">
  Dynamic styles
</div>
```

---

## 13. Navigation with routerLink

```html
<!-- Navigate to home page -->
<a routerLink="/home">Go Home</a>

<!-- Navigate with parameters -->
<a [routerLink]="['/products', productId]">View Product</a>

<!-- Highlight active link -->
<a routerLink="/home" routerLinkActive="active">Home</a>

<!-- Exact match for active link -->
<a 
  routerLink="/home" 
  routerLinkActive="active"
  [routerLinkActiveOptions]="{ exact: true }"
>
  Home
</a>
```

---

## 14. Forms and Validation

```typescript
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  // ...
})
export class MyComponent {
  formData = {
    name: '',
    email: '',
    message: ''
  };

  submitForm(): void {
    if (this.formData.name && this.formData.email) {
      console.log('Form submitted:', this.formData);
      // Send to server
    } else {
      alert('Please fill all fields');
    }
  }
}
```

---

## 15. Common Operators

```typescript
// Filter array
const expensive = products.filter(p => p.price > 100);

// Map array (transform each item)
const names = products.map(p => p.name);

// Check conditions
const hasVegetarian = products.some(p => p.vegeterian);
const allAffordable = products.every(p => p.price < 50);

// Find first match
const pizza = products.find(p => p.name.includes('Pizza'));

// Count items
const count = products.length;

// Sort array
const sorted = [...products].sort((a, b) => a.price - b.price);
```

---

## Real Example: Products Page Pattern

```typescript
export class ProductsPageComponent implements OnInit {
  // 1. Properties
  allProducts: Product[] = [];
  filteredProducts: Product[] = [];
  isLoading = true;
  selectedCategory: number | null = null;
  errorMessage = '';

  constructor(private service: RestaurantService) {}

  // 2. Load on init
  ngOnInit(): void {
    this.loadProducts();
  }

  // 3. Get data from API
  loadProducts(): void {
    this.isLoading = true;
    this.service.getAllProducts().subscribe({
      next: (data) => {
        this.allProducts = data;
        this.filteredProducts = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load products';
        this.isLoading = false;
      }
    });
  }

  // 4. Handle user action
  filterByCategory(categoryId: number): void {
    if (categoryId === 0) {
      this.filteredProducts = this.allProducts;
    } else {
      this.filteredProducts = this.allProducts.filter(
        p => p.categoryId === categoryId
      );
    }
  }

  // 5. Another user action
  addToCart(product: Product): void {
    this.service.addToBasket({
      productId: product.id,
      quantity: 1,
      price: product.price
    }).subscribe({
      next: () => alert('Added to cart!'),
      error: () => alert('Error adding to cart')
    });
  }
}
```

---

These patterns cover 90% of what you'll do in Angular. Keep this as a reference! 📖
