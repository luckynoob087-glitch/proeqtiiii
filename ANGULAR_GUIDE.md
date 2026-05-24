# 🍽️ Restaurant Ordering Website - Beginner's Guide

## Overview

This is a modern, beginner-friendly Angular 21+ restaurant ordering website with **3 pages**:

1. **Home Page** - Introduction and information about the restaurant
2. **Products Page** - Menu with filtering options
3. **Cart Page** - Shopping cart with order summary

---

## 📁 Project Structure

```
src/
├── app/
│   ├── app.ts                      # Main app component (simple router outlet)
│   ├── app.routes.ts               # All page routes
│   ├── app.config.ts               # App configuration with providers
│   ├── restaurant.service.ts       # API service for backend calls
│   ├── pages/
│   │   ├── introduction-page/      # Home page with intro content
│   │   │   ├── introduction-page.component.ts
│   │   │   ├── introduction-page.component.html
│   │   │   └── introduction-page.component.css
│   │   ├── products-page/          # Menu page with filters
│   │   │   ├── products-page.component.ts
│   │   │   ├── products-page.component.html
│   │   │   └── products-page.component.css
│   │   └── cart-page/              # Shopping cart page
│   │       ├── cart-page.component.ts
│   │       ├── cart-page.component.html
│   │       └── cart-page.component.css
├── main.ts                         # Application entry point
├── styles.css                      # Global styles
└── index.html                      # Main HTML file
```

---

## 🚀 How It Works

### 1. **Routing System** (app.routes.ts)

```typescript
export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },      // Default redirect
  { path: 'home', component: IntroductionPageComponent },    // Home page
  { path: 'products', component: ProductsPageComponent },    // Products page
  { path: 'cart', component: CartPageComponent },            // Cart page
  { path: '**', redirectTo: '/home' }                        // Wildcard - redirect unknown paths
];
```

**How it works:**
- When you visit the website, it automatically goes to `/home`
- Each route loads a different component (page)
- Unknown routes are redirected to home

### 2. **Navigation Bar**

Every page has the same navigation bar at the top:
```html
<nav class="navbar">
  <a routerLink="/home">Home</a>
  <a routerLink="/products">Menu</a>
  <a routerLink="/cart">Cart</a>
</nav>
```

The `routerLink` directive makes navigation work without page reload (SPA - Single Page Application).

### 3. **API Service** (restaurant.service.ts)

The service handles all communication with the backend API:

```typescript
// Example: Get all products
getAllProducts(): Observable<Product[]> {
  return this.http.get<Product[]>(`${this.apiUrl}/Products/GetAll`);
}
```

**Key Points:**
- `Observable` = A stream of data from the server
- `.subscribe()` = Listening for the data to arrive
- The API base URL: `https://restaurant.stepprojects.ge/api`

---

## 📖 Page Explanations

### Page 1: Introduction (Home Page)

**File:** `introduction-page.component.ts`

**What it does:**
- Shows welcome message and features
- Displays why customers should choose the restaurant
- "Start Ordering Now" button links to products page

**How to modify:**
```typescript
// Change welcome text in the HTML
<h1>Welcome to My Restaurant 🍕</h1>

// Add more features in the features section
<div class="feature">
  <div class="feature-icon">🌟</div>
  <h3>Your Feature Title</h3>
  <p>Your feature description</p>
</div>
```

---

### Page 2: Products (Menu Page)

**File:** `products-page.component.ts`

**Key Features:**

1. **Load Data on Start:**
```typescript
ngOnInit(): void {
  this.loadAllData();  // Runs when page loads
}
```

2. **Filter Products:**
```typescript
applyFilters(): void {
  // Gets filtered products from API
  this.restaurantService.getFilteredProducts(...)
}
```

3. **Add to Cart:**
```typescript
addToBasket(product: Product): void {
  // Sends product to API to add it to cart
}
```

**Available Filters:**
- Category dropdown
- Vegetarian checkbox
- Nuts allergen checkbox
- Spiciness slider (0-5)

---

### Page 3: Cart (Shopping Cart)

**File:** `cart-page.component.ts`

**Key Features:**

1. **Calculate Total:**
```typescript
getTotal(): number {
  return this.basketItems.reduce(
    (total, item) => total + (item.price * item.quantity),
    0
  );
}
```

2. **Remove Items:**
```typescript
removeItem(itemId: number): void {
  // Removes item from cart via API
}
```

3. **Place Order:**
```typescript
placeOrder(): void {
  // Shows success message
  // Could be extended to process payment
}
```

**Order Summary Includes:**
- Number of items
- Subtotal
- Delivery fee (2.00 ₾)
- Tax (18%)
- **Total price**

---

## 🧠 Understanding Key Concepts

### Observable & Subscribe

```typescript
// Without subscribe - nothing happens
this.restaurantService.getAllProducts();

// With subscribe - we wait for data and handle it
this.restaurantService.getAllProducts().subscribe({
  next: (products) => {
    this.products = products;  // Data arrived!
  },
  error: (error) => {
    console.error('Error:', error);  // Something went wrong
  }
});
```

### Two-Way Binding with ngModel

```typescript
// In TypeScript
filterVegeterian = false;

// In HTML
<input type="checkbox" [(ngModel)]="filterVegeterian">

// Now when user checks/unchecks, filterVegeterian updates automatically!
```

### ngIf - Show/Hide Elements

```html
<!-- Show only if isLoading is true -->
<div *ngIf="isLoading">Loading...</div>

<!-- Show only if isLoading is false -->
<div *ngIf="!isLoading">Products loaded!</div>
```

### ngFor - Loop Through Lists

```html
<!-- Loop through all products -->
<div *ngFor="let product of allProducts" class="product-card">
  <h3>{{ product.name }}</h3>
  <p>{{ product.price }} ₾</p>
</div>
```

---

## 🎨 Styling

Each component has its own CSS file:
- Global styles in `styles.css`
- Component-specific styles in `component-name.component.css`
- **Color scheme:**
  - Primary: `#667eea` (Purple)
  - Secondary: `#764ba2` (Dark Purple)
  - Success: `#4caf50` (Green)
  - Error: `#f44336` (Red)

---

## 🔧 Common Modifications

### Change Restaurant Name

Find this in each component's HTML:
```html
<div class="logo">🍽️ My Restaurant</div>
<h1>Welcome to My Restaurant 🍕</h1>
```

Replace "My Restaurant" with your restaurant name.

### Add New Filter

In `products-page.component.ts`:

```typescript
// Add new property
newFilter = '';

// Add to applyFilters method
this.restaurantService.getFilteredProducts(
  // ... existing filters
  this.newFilter || undefined
)
```

Then add HTML:
```html
<div class="filter-group">
  <label>New Filter:</label>
  <input [(ngModel)]="newFilter" (change)="applyFilters()">
</div>
```

### Change Colors

In any CSS file:
```css
/* Find and replace color codes */
#667eea → your primary color
#764ba2 → your secondary color
```

---

## 🚦 Running the Application

```bash
# Start development server
npm start

# Application runs on: http://localhost:4200

# Build for production
npm run build

# Run tests
npm test
```

---

## 📱 Mobile Responsive

All pages are mobile-friendly with responsive grids:
- Desktop: Full layout with sidebars
- Tablet: Adjusted spacing
- Mobile: Single column layout

---

## 🔗 API Endpoints Used

The application communicates with these API endpoints:

```
GET  /Products/GetAll              - Get all products
GET  /Products/GetFiltered         - Get filtered products
GET  /Categories/GetAll            - Get all categories
GET  /Categories/GetCategory/{id}  - Get specific category
GET  /Baskets/GetAll              - Get basket items
POST /Baskets/AddToBasket         - Add item to basket
PUT  /Baskets/UpdateBasket        - Update basket item
DELETE /Baskets/DeleteProduct/{id} - Remove from basket
```

---

## 💡 Tips for Beginners

1. **Always check the browser console** (`F12` > Console) for error messages
2. **Use `console.log()`** to debug data:
   ```typescript
   console.log('Products:', this.allProducts);
   ```
3. **Test filters** individually before combining them
4. **Check network tab** (`F12` > Network) to see API calls
5. **Read error messages carefully** - they usually tell you what's wrong

---

## 🎓 Learning Resources

- [Angular Official Docs](https://angular.io/docs)
- [RxJS Documentation](https://rxjs.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## 📝 Code Quality Tips

✅ **DO:**
- Add comments explaining complex logic
- Use meaningful variable names
- Keep components focused on one responsibility
- Use TypeScript types

❌ **DON'T:**
- Mix business logic with UI logic
- Create huge components
- Ignore error handling
- Use `any` type everywhere

---

**Happy Coding! 🚀**

This is a beginner-friendly project to learn Angular. Feel free to experiment and build upon it!
