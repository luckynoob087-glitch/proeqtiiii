# Page-Specific Guide 📖

This guide explains each page in detail with code examples.

---

## 🏠 Page 1: Introduction/Home Page

**Location:** `src/app/pages/introduction-page/`  
**URL:** `http://localhost:4200/home` or `http://localhost:4200/` (default)

### What It Does

Welcomes users to the restaurant and shows:
- Restaurant name and tagline
- 3 key features (fresh ingredients, fast delivery, best prices)
- "Start Ordering Now" button → goes to `/products`
- "About Us" section
- "Why Choose Us" section with 4 reasons

### How It Works

**TypeScript (introduction-page.component.ts):**
```typescript
export class IntroductionPageComponent {
  // This page doesn't need much logic!
  // It just displays static content and navigation
}
```

**Key Feature:** The "Start Ordering Now" button:
```html
<button routerLink="/products" class="btn-primary">
  Start Ordering Now
</button>
```

This uses `routerLink="/products"` to navigate to the products page.

### How to Customize

**Change Welcome Text:**
```html
<!-- Find this line -->
<h1>Welcome to My Restaurant 🍕</h1>
<!-- Change to -->
<h1>Welcome to [Your Restaurant Name] 🍕</h1>
```

**Add New Feature:**
```html
<!-- Find the features section and add -->
<div class="feature">
  <div class="feature-icon">🎁</div>
  <h3>Special Offers</h3>
  <p>Get discounts on bulk orders</p>
</div>
```

**Change Colors:**
In `introduction-page.component.css`, find and replace:
- `#667eea` → your primary color
- `#764ba2` → your secondary color

---

## 🍽️ Page 2: Products/Menu Page

**Location:** `src/app/pages/products-page/`  
**URL:** `http://localhost:4200/products`

### What It Does

Shows all restaurant menu items with:
- **Left sidebar:** Filters
  - Category dropdown
  - Vegetarian checkbox
  - Nuts allergen checkbox
  - Spiciness slider (0-5)
  - Clear Filters button
- **Center area:** Product grid (3-4 items per row)
- **Product cards:** Image, name, tags, price, "Add to Cart" button
- **Success message:** Appears when item added

### How It Works

**Step 1: Load Data**
```typescript
ngOnInit(): void {
  this.loadAllData();  // Runs when page opens
}

loadAllData(): void {
  // Get all products from API
  this.restaurantService.getAllProducts().subscribe({
    next: (products) => {
      this.allProducts = products;  // Store in variable
      this.isLoading = false;        // Hide loading message
    }
  });
}
```

**Step 2: Show Products**
```html
<!-- Show loading message -->
<div *ngIf="isLoading">⏳ Loading menu items...</div>

<!-- Show products when ready -->
<div *ngIf="!isLoading" class="products-grid">
  <div *ngFor="let product of allProducts" class="product-card">
    <h3>{{ product.name }}</h3>
    <p>{{ product.price }} ₾</p>
    <button (click)="addToBasket(product)">🛒 Add to Cart</button>
  </div>
</div>
```

**Step 3: Apply Filters**
```typescript
applyFilters(): void {
  // Check if any filter is selected
  if (no filters selected) {
    this.loadAllData();  // Show all products
  } else {
    // Get filtered products from API
    this.restaurantService.getFilteredProducts(
      vegetarian, nuts, spiciness, categoryId
    ).subscribe({
      next: (products) => {
        this.allProducts = products;  // Show filtered results
      }
    });
  }
}
```

**Step 4: Add to Cart**
```typescript
addToBasket(product: Product): void {
  // Send to API
  this.restaurantService.addToBasket({
    productId: product.id,
    quantity: 1,
    price: product.price
  }).subscribe({
    next: () => {
      this.successMessage = '✅ Added to cart!';
      setTimeout(() => {
        this.successMessage = '';  // Hide after 3 seconds
      }, 3000);
    },
    error: (error) => {
      alert('❌ Error adding to cart');
    }
  });
}
```

### Key Code Snippets

**Filter Change Event:**
```html
<!-- When user selects category, applyFilters() is called -->
<select [(ngModel)]="selectedCategoryId" (change)="applyFilters()">
```

**Vegetarian Tag:**
```html
<!-- Only show if product.vegeterian is true -->
<span *ngIf="product.vegeterian" class="tag tag-vegetarian">
  🥬 Vegetarian
</span>
```

**Spiciness Slider:**
```html
<input 
  type="range" 
  min="0" 
  max="5" 
  [(ngModel)]="filterSpiciness" 
  (change)="applyFilters()"
>
<span>{{ filterSpiciness }}</span>  <!-- Shows current value -->
```

### How to Customize

**Add New Filter:**
```typescript
// In products-page.component.ts
newFilter: boolean = false;

applyFilters(): void {
  // Add to getFilteredProducts call
  this.restaurantService.getFilteredProducts(
    this.filterVegeterian || undefined,
    this.filterNuts || undefined,
    this.filterSpiciness || undefined,
    this.selectedCategoryId || undefined
    // this.newFilter || undefined  ← Add here
  )
}
```

```html
<!-- In HTML, add filter group -->
<div class="filter-group">
  <label>
    <input type="checkbox" [(ngModel)]="newFilter" (change)="applyFilters()">
    <span>My New Filter</span>
  </label>
</div>
```

**Change Products Per Row:**
```css
/* In products-page.component.css */
.products-grid {
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  /* Change 180px to 220px for fewer columns, 150px for more columns */
}
```

**Change Success Message Duration:**
```typescript
setTimeout(() => {
  this.successMessage = '';
}, 3000);  // Change 3000 to 5000 for 5 seconds
```

---

## 🛒 Page 3: Cart/Shopping Cart Page

**Location:** `src/app/pages/cart-page/`  
**URL:** `http://localhost:4200/cart`

### What It Does

Shows:
- **Left area:** List of items in cart
  - Item name
  - Quantity
  - Unit price
  - Total price per item
  - Remove button
- **Right area:** Order Summary
  - Number of items
  - Subtotal
  - Delivery fee (2.00 ₾)
  - Tax (18%)
  - **Total price**
  - Place Order button
  - Continue Shopping button
  - Additional info box

### How It Works

**Step 1: Load Cart**
```typescript
ngOnInit(): void {
  this.loadBasketItems();
}

loadBasketItems(): void {
  this.restaurantService.getBasket().subscribe({
    next: (items) => {
      this.basketItems = items;  // Store cart items
      this.isLoading = false;
    }
  });
}
```

**Step 2: Show Empty State (if no items)**
```html
<div *ngIf="basketItems.length === 0" class="empty-cart">
  <h2>Your cart is empty</h2>
  <button routerLink="/products">Start Shopping</button>
</div>
```

**Step 3: Show Items (if has items)**
```html
<div *ngIf="basketItems.length > 0" class="cart-grid">
  <!-- Items list -->
  <div class="cart-items">
    <div *ngFor="let item of basketItems" class="cart-item">
      <div>{{ item.product?.name }}</div>
      <div>Quantity: {{ item.quantity }}</div>
      <div>{{ (item.price * item.quantity).toFixed(2) }} ₾</div>
      <button (click)="removeItem(item.id)">❌ Remove</button>
    </div>
  </div>

  <!-- Summary -->
  <div class="order-summary">
    <p>Subtotal: {{ getTotal() }} ₾</p>
    <p>Delivery: 2.00 ₾</p>
    <p>Tax: {{ (getTotal() * 0.18).toFixed(2) }} ₾</p>
    <h3>Total: {{ (getTotal() + 2 + getTotal() * 0.18).toFixed(2) }} ₾</h3>
  </div>
</div>
```

**Step 4: Remove Item**
```typescript
removeItem(itemId: number): void {
  this.restaurantService.deleteFromBasket(itemId).subscribe({
    next: () => {
      this.message = '✅ Item removed!';
      this.loadBasketItems();  // Refresh cart
      setTimeout(() => {
        this.message = '';
      }, 3000);
    }
  });
}
```

**Step 5: Calculate Total**
```typescript
getTotal(): number {
  // Sum up price * quantity for all items
  return this.basketItems.reduce(
    (total, item) => total + (item.price * item.quantity),
    0  // Start from 0
  );
}

// Example: 3 items
// Item 1: 10 ₾ × 2 = 20 ₾
// Item 2: 15 ₾ × 1 = 15 ₾
// Item 3: 5 ₾ × 3 = 15 ₾
// Total = 20 + 15 + 15 = 50 ₾
```

### Order Summary Formula

```
Subtotal = getTotal()
Delivery Fee = 2.00 ₾ (fixed)
Tax = Subtotal × 18% = Subtotal × 0.18
─────────────────────────────────
TOTAL = Subtotal + Delivery Fee + Tax
```

**Example:**
```
Subtotal: 100.00 ₾
Delivery: 2.00 ₾
Tax: 18.00 ₾ (100 × 0.18)
─────────────────────
TOTAL: 120.00 ₾
```

### Key Code Snippets

**Format Number to 2 Decimals:**
```typescript
price.toFixed(2)  // 5 becomes "5.00", 5.5 becomes "5.50"
```

**Calculate Tax:**
```typescript
(this.getTotal() * 0.18).toFixed(2)
```

**Show Item Count:**
```html
<div>Total Items: {{ getTotalItems() }}</div>
```

```typescript
getTotalItems(): number {
  return this.basketItems.reduce((total, item) => total + item.quantity, 0);
}
```

### How to Customize

**Change Delivery Fee:**
```html
<!-- Find this line -->
<p>Delivery Fee: 2.00 ₾</p>
<!-- Change to -->
<p>Delivery Fee: 3.50 ₾</p>

<!-- And here -->
{{ (getTotal() + 2 + getTotal() * 0.18).toFixed(2) }} ₾
<!-- Change to -->
{{ (getTotal() + 3.50 + getTotal() * 0.18).toFixed(2) }} ₾
```

**Change Tax Rate:**
```html
<!-- Find the tax line -->
<p>Tax (18%): {{ (getTotal() * 0.18).toFixed(2) }} ₾</p>
<!-- Change to (e.g., 20%) -->
<p>Tax (20%): {{ (getTotal() * 0.20).toFixed(2) }} ₾</p>

<!-- And in the total -->
{{ (getTotal() + 2 + getTotal() * 0.18).toFixed(2) }}
<!-- Change to -->
{{ (getTotal() + 2 + getTotal() * 0.20).toFixed(2) }}
```

**Add More Info Items:**
```html
<div class="additional-info">
  <h3>📦 Delivery Information</h3>
  <p>Deliveries available: 10AM - 10PM</p>
  
  <h3>🔒 Your New Info</h3>
  <p>Your new information here</p>
</div>
```

---

## 🔗 Connecting Pages

All pages connect through the **Navigation Bar**:

```html
<nav class="navbar">
  <a routerLink="/home">Home</a>
  <a routerLink="/products">Menu</a>
  <a routerLink="/cart">Cart</a>
</nav>
```

Buttons that navigate:
- Home page → "Start Shopping" button → Products page
- Products page → "Add to Cart" button → (stays on products, shows message)
- Products page → "Cart" link in navbar → Cart page
- Cart page → "Continue Shopping" button → Products page

---

## 📊 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     INTRODUCTION PAGE                        │
│  Just display content, navigate to Products via button      │
└────────────────────────────┬────────────────────────────────┘
                             │ routerLink="/products"
                             ↓
┌─────────────────────────────────────────────────────────────┐
│                      PRODUCTS PAGE                           │
│  1. ngOnInit() → loadAllData()                              │
│  2. Service calls API: GET /Products/GetAll               │
│  3. Data arrives → display in products-grid                │
│  4. User selects filters → applyFilters()                  │
│  5. Service calls API: GET /Products/GetFiltered          │
│  6. Data arrives → display filtered results                │
│  7. User clicks "Add to Cart" → addToBasket()             │
│  8. Service calls API: POST /Baskets/AddToBasket          │
│  9. Show success message                                    │
└────────────────────────┬──────────────────┬────────────────┘
                         │                  │
          routerLink="/cart"          routerLink="/products"
                         ↓                  │
┌─────────────────────────────────────────────────────────────┐
│                      CART PAGE                               │
│  1. ngOnInit() → loadBasketItems()                          │
│  2. Service calls API: GET /Baskets/GetAll               │
│  3. Data arrives → display cart items                      │
│  4. Calculate total, tax, delivery                         │
│  5. User clicks "Remove" → removeItem()                   │
│  6. Service calls API: DELETE /Baskets/DeleteProduct     │
│  7. Reload cart items                                      │
│  8. User clicks "Place Order" → placeOrder()             │
│  9. Show success message                                    │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎯 Quick Reference

### Introduction Page
- **Purpose:** Welcome users
- **Action:** Click "Start Shopping" → go to Products
- **Components:** Text sections, buttons, no data loading

### Products Page
- **Purpose:** Browse and filter menu items
- **Actions:** Select filters, add to cart
- **Data:** GET all products, GET filtered products, POST to basket
- **State:** Products list, filters, success message

### Cart Page
- **Purpose:** Review order before checkout
- **Actions:** Remove items, place order, continue shopping
- **Data:** GET basket items, DELETE from basket
- **Calculations:** Total, tax, delivery fee

---

These guides should help you understand and modify each page! 📚
