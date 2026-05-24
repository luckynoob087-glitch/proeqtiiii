# Quick Start Guide 🚀

## What Changed?

Your Angular application has been completely restructured into a **3-page website** with professional routing and beginner-friendly code.

---

## The 3 Pages

### 1️⃣ Home Page `/home`
- Welcome message with restaurant info
- Features overview
- "Start Shopping" button

### 2️⃣ Menu Page `/products`
- Browse all menu items
- 4 types of filters:
  - **Category** dropdown
  - **Vegetarian** checkbox
  - **Nuts Allergen** checkbox  
  - **Spiciness** slider
- Add items to cart with one click
- Success notification when added

### 3️⃣ Cart Page `/cart`
- View all items in cart
- See item quantity and price
- Remove items individually
- **Order Summary** with:
  - Subtotal
  - Delivery fee
  - Tax calculation
  - **Total price**
- Place order button
- Continue shopping button

---

## Navigation

Every page has a **Navbar** at the top:
```
🍽️ My Restaurant | Home | Menu | Cart
```

Click any link to navigate to that page. **No page reloads** - it's a Single Page Application!

---

## File Structure Explained

```
src/app/
├── app.ts                          # Main app (just shows pages)
├── app.routes.ts                   # Page routes
├── restaurant.service.ts           # API calls
├── pages/
│   ├── introduction-page/          # 📍 Home page
│   ├── products-page/              # 🍽️ Menu page  
│   └── cart-page/                  # 🛒 Cart page
└── app.config.ts                   # App setup
```

---

## How to Run

```bash
# Install dependencies (first time only)
npm install

# Start the server
npm start

# Open in browser
http://localhost:4200
```

You'll see the **Home Page** first, then navigate to other pages using the navbar.

---

## Code Examples

### How Data Flows

1. **User clicks "Start Shopping"** → Goes to `/products`
2. **Products Page Loads** → Calls `loadAllData()`
3. **Service Calls API** → Gets products from backend
4. **Data Arrives** → Products display in grid
5. **User clicks "Add to Cart"** → Calls `addToBasket()`
6. **Service Calls API** → Sends item to backend
7. **Success Message** → Shows confirmation

### Simple Data Binding

```typescript
// TypeScript (app.ts or component.ts)
filterVegeterian = false;
selectedCategoryId: number | null = null;

// HTML (app.html or component.html)
<input type="checkbox" [(ngModel)]="filterVegeterian">
<select [(ngModel)]="selectedCategoryId">

// Result: When user changes input, TypeScript variable updates automatically!
```

### Loop Through Products

```html
<!-- Show each product -->
<div *ngFor="let product of allProducts">
  <h3>{{ product.name }}</h3>
  <p>{{ product.price }} ₾</p>
  <button (click)="addToBasket(product)">Add to Cart</button>
</div>
```

---

## Color Scheme

The app uses a modern purple gradient:
- **Primary Purple:** `#667eea`
- **Dark Purple:** `#764ba2`
- **Success Green:** `#4caf50`
- **Error Red:** `#f44336`

**Change colors:** Search for these hex codes in `.css` files and replace with your colors.

---

## API Integration

The app communicates with: `https://restaurant.stepprojects.ge/api`

**Main endpoints:**
- `GET /Products/GetAll` - Get all menu items
- `GET /Products/GetFiltered` - Filter items
- `GET /Categories/GetAll` - Get categories
- `GET /Baskets/GetAll` - Get shopping cart
- `POST /Baskets/AddToBasket` - Add item
- `DELETE /Baskets/DeleteProduct/{id}` - Remove item

---

## Common Tasks

### Change Restaurant Name
Find in every HTML file and replace:
```html
🍽️ My Restaurant  →  🍽️ Your Restaurant Name
```

### Add New Filter
1. Add property in component TypeScript:
   ```typescript
   myFilter = '';
   ```
2. Add to HTML:
   ```html
   <input [(ngModel)]="myFilter" (change)="applyFilters()">
   ```
3. Use in filter function

### Change Navbar Text
Edit the `routerLink` labels in each page's HTML.

### Modify Product Card
Edit `product-card` CSS in `products-page.component.css`

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Cannot find module" error | Run `npm install` |
| API returns 404 | Check if API endpoint is correct |
| Page doesn't update | Check browser console for errors (F12) |
| Filters don't work | Make sure `applyFilters()` is called |
| Navigation not working | Check `routerLink` paths |

---

## Browser Developer Tools (F12)

**Use these to debug:**
- **Console** - See error messages
- **Network** - Watch API calls
- **Elements** - Inspect HTML
- **Sources** - Debug TypeScript

---

## Next Steps to Learn

1. ✅ Run the app and explore all 3 pages
2. ✅ Change some text and colors
3. ✅ Add a new filter category
4. ✅ Create a 4th page (Settings, About, etc.)
5. ✅ Connect to your own API

---

## Documentation Files

- **ANGULAR_GUIDE.md** - Full beginner's guide with detailed explanations
- **README.md** - Original Angular project docs
- **This file** - Quick start reference

---

## Support

For Angular help:
- Check **ANGULAR_GUIDE.md** in this project
- Visit [Angular.io](https://angular.io)
- Check [TypeScript Docs](https://www.typescriptlang.org)

---

**You're all set! Happy coding! 🎉**
