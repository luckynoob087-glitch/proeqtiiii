import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Category, Product, RestaurantService } from '../../restaurant.service';
import { HeaderComponent } from '../../shared/header/header.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HeaderComponent],
  templateUrl: './products-page.component.html',
  styleUrls: ['./products-page.component.css'],
})
export class ProductsPageComponent implements OnInit {
  // List of all products from the API
  allProducts: Product[] = [];

  // List of all categories from the API
  categories: Category[] = [];

  // Currently selected category filter
  selectedCategoryId: number | null = null;

  // Filter states
  filterVegeterian = false;
  filterNuts = false;
  filterSpiciness = 0;

  // Loading state
  isLoading = true;

  // Error message
  errorMessage = '';

  // Success message when item is added
  successMessage = '';

  constructor(
    private restaurantService: RestaurantService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadAllData();
  }

  // Load products and categories from API
  loadAllData(): void {
    this.isLoading = true;
    this.errorMessage = '';

    // Get all products
    this.restaurantService.getAllProducts().subscribe({
      next: (products) => {
        this.allProducts = products || [];
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        this.errorMessage = `Error loading products: ${error?.message || 'Unknown error'}`;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });

    // Get all categories
    this.restaurantService.getAllCategories().subscribe({
      next: (categories) => {
        this.categories = categories || [];
        this.cdr.markForCheck();
      },
      error: (error) => {
        this.errorMessage = `Error loading categories: ${error?.message || 'Unknown error'}`;
        this.cdr.markForCheck();
      },
    });
  }

  // Filter products based on selected filters
  applyFilters(): void {
    this.isLoading = true;
    this.errorMessage = '';

    // If no filters are selected, show all products
    if (
      !this.filterVegeterian &&
      !this.filterNuts &&
      this.filterSpiciness === 0 &&
      !this.selectedCategoryId
    ) {
      this.loadAllData();
      return;
    }

    // Use the filtered API endpoint
    this.restaurantService
      .getFilteredProducts(
        this.filterVegeterian ? true : undefined,
        this.filterNuts ? true : undefined,
        this.filterSpiciness > 0 ? this.filterSpiciness : undefined,
        this.selectedCategoryId ? this.selectedCategoryId : undefined,
      )
      .subscribe({
        next: (products) => {
          this.allProducts = products;
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: (error) => {
          this.errorMessage = `Error applying filters: ${error?.message || 'Unknown error'}`;
          this.isLoading = false;
          this.cdr.markForCheck();
        },
      });
  }

  // Clear all filters
  clearFilters(): void {
    this.selectedCategoryId = null;
    this.filterVegeterian = false;
    this.filterNuts = false;
    this.filterSpiciness = 0;
    this.loadAllData();
  }

  // Add product to basket
  addToBasket(product: Product): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    this.restaurantService.getBasket().subscribe({
      next: (basketItems) => {
        const existingQuantity = basketItems
          .filter((item) => this.getBasketProductId(item) === product.id)
          .reduce((total, item) => total + item.quantity, 0);

        const request = existingQuantity
          ? this.restaurantService.updateBasket({
              productId: product.id,
              quantity: existingQuantity + 1,
              price: product.price,
            })
          : this.restaurantService.addToBasket({
              productId: product.id,
              quantity: 1,
              price: product.price,
            });

        request.subscribe({
          next: () => {
            this.successMessage = `${product.name || 'Product'} added to cart!`;
            setTimeout(() => {
              this.successMessage = '';
              this.cdr.markForCheck();
            }, 3000);
            this.cdr.markForCheck();
          },
          error: () => {
            this.errorMessage = 'Error adding to cart';
            this.cdr.markForCheck();
          },
        });
      },
      error: () => {
        this.errorMessage = 'Error checking cart';
        this.cdr.markForCheck();
      },
    });
  }

  private getBasketProductId(item: {
    productId?: number;
    product?: { id: number } | null;
  }): number {
    return item.productId ?? item.product?.id ?? 0;
  }
}
