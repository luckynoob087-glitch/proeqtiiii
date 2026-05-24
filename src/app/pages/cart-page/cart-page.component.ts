import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BasketItem, RestaurantService } from '../../restaurant.service';
import { HeaderComponent } from '../../shared/header/header.component';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HeaderComponent],
  templateUrl: './cart-page.component.html',
  styleUrls: ['./cart-page.component.css'],
})
export class CartPageComponent implements OnInit {
  basketItems: BasketItem[] = [];
  isLoading = true;
  message = '';
  errorMessage = '';
  deletingProductId: number | null = null;
  showCheckoutForm = false;
  checkoutErrorMessage = '';
  checkoutData = {
    cardHolder: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
  };

  constructor(
    private restaurantService: RestaurantService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadBasketItems();
  }

  loadBasketItems(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.restaurantService.getBasket().subscribe({
      next: (items) => {
        this.basketItems = this.normalizeBasketItems(items || []);
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.isLoading = false;
        this.errorMessage = 'Failed to load cart. Please try again.';
        this.basketItems = [];
        this.cdr.markForCheck();
      },
    });
  }

  removeItem(productId: number): void {
    if (this.deletingProductId !== null) return;

    this.deletingProductId = productId;

    this.restaurantService.deleteFromBasket(productId).subscribe({
      next: () => {
        this.basketItems = this.basketItems.filter((item) => this.getProductId(item) !== productId);
        this.message = 'Item removed from cart!';
        this.deletingProductId = null;
        setTimeout(() => {
          this.message = '';
          this.cdr.markForCheck();
        }, 3000);
        this.cdr.markForCheck();
      },
      error: () => {
        this.deletingProductId = null;
        this.message = 'Error removing item. Please try again.';
        this.cdr.markForCheck();
      },
    });
  }

  changeQuantity(item: BasketItem, quantity: number): void {
    const productId = this.getProductId(item);

    if (!productId) {
      this.message = 'This cart item cannot be updated.';
      return;
    }

    if (quantity < 1) {
      this.removeItem(productId);
      return;
    }

    this.restaurantService
      .updateBasket({
        productId,
        quantity,
        price: item.price,
      })
      .subscribe({
        next: () => {
          this.basketItems = this.basketItems.map((basketItem) =>
            this.getProductId(basketItem) === productId ? { ...basketItem, quantity } : basketItem,
          );
          this.message = 'Cart updated!';
          setTimeout(() => {
            this.message = '';
            this.cdr.markForCheck();
          }, 2000);
          this.cdr.markForCheck();
        },
        error: () => {
          this.message = 'Error updating cart. Please try again.';
          this.cdr.markForCheck();
        },
      });
  }

  getTotal(): number {
    return this.basketItems.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  getTotalItems(): number {
    return this.basketItems.reduce((total, item) => total + item.quantity, 0);
  }

  placeOrder(): void {
    if (this.basketItems.length === 0) {
      this.message = 'Your cart is empty!';
      return;
    }

    this.showCheckoutForm = true;
    this.checkoutErrorMessage = '';
  }

  completeOrder(): void {
    this.checkoutErrorMessage = '';

    if (
      !this.checkoutData.cardHolder.trim() ||
      !this.checkoutData.cardNumber.trim() ||
      !this.checkoutData.expiry.trim() ||
      !this.checkoutData.cvc.trim()
    ) {
      this.checkoutErrorMessage = 'Please fill in all payment fields.';
      return;
    }

    this.clearCartItems('Order completed successfully!', () => {
      this.checkoutErrorMessage = 'Cart items could not be identified.';
    });
  }

  getProductId(item: BasketItem): number {
    return item.productId ?? item.product?.id ?? 0;
  }

  normalizeBasketItems(items: BasketItem[]): BasketItem[] {
    const byProductId = new Map<number, BasketItem>();

    for (const item of items) {
      const productId = this.getProductId(item);

      if (!productId) {
        continue;
      }

      const existing = byProductId.get(productId);

      if (existing) {
        existing.quantity += item.quantity;
        continue;
      }

      byProductId.set(productId, {
        ...item,
        productId,
        product: item.product,
      });
    }

    return Array.from(byProductId.values());
  }

  clearCart(): void {
    this.clearCartItems('Cart cleared!', () => {
      this.message = 'Cart items could not be identified.';
    });
  }

  private clearCartItems(successMessage: string, onEmptyIds: () => void): void {
    const productIds = Array.from(
      new Set(
        this.basketItems
          .map((item) => this.getProductId(item))
          .filter((productId): productId is number => productId > 0),
      ),
    );

    if (productIds.length === 0) {
      onEmptyIds();
      this.cdr.markForCheck();
      return;
    }

    forkJoin(
      productIds.map((productId) => this.restaurantService.deleteFromBasket(productId)),
    ).subscribe({
      next: () => {
        this.basketItems = [];
        this.showCheckoutForm = false;
        this.checkoutData = {
          cardHolder: '',
          cardNumber: '',
          expiry: '',
          cvc: '',
        };
        this.message = successMessage;
        this.cdr.markForCheck();
      },
      error: () => {
        this.message = 'Could not clear cart. Please try again.';
        this.cdr.markForCheck();
      },
    });
  }
}
