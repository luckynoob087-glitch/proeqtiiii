import { of } from 'rxjs';
import { CartPageComponent } from './cart-page.component';

describe('CartPageComponent', () => {
  let component: CartPageComponent;
  let restaurantService: {
    getBasket: ReturnType<typeof vi.fn>;
    updateBasket: ReturnType<typeof vi.fn>;
    deleteFromBasket: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    restaurantService = {
      getBasket: vi.fn(() => of([])),
      updateBasket: vi.fn(() => of({})),
      deleteFromBasket: vi.fn(() => of({})),
    };

    component = new CartPageComponent(restaurantService as any, { markForCheck: vi.fn() } as any);
  });

  it('uses nested product id when changing quantity for GetAll basket items', () => {
    const item = {
      quantity: 1,
      price: 10,
      product: {
        id: 1,
        name: 'Salad',
        price: 10,
        image: null,
        vegeterian: false,
        nuts: false,
        spiciness: 1,
        categoryId: 1,
      },
    };

    component.changeQuantity(item, 2);

    expect(restaurantService.updateBasket).toHaveBeenCalledWith({
      productId: 1,
      quantity: 2,
      price: 10,
    });
  });

  it('normalizes duplicate basket rows into one item per product', () => {
    const items = [
      {
        quantity: 1,
        price: 10,
        product: {
          id: 1,
          name: 'Salad',
          price: 10,
          image: null,
          vegeterian: false,
          nuts: false,
          spiciness: 1,
          categoryId: 1,
        },
      },
      {
        quantity: 2,
        price: 10,
        product: {
          id: 1,
          name: 'Salad',
          price: 10,
          image: null,
          vegeterian: false,
          nuts: false,
          spiciness: 1,
          categoryId: 1,
        },
      },
      {
        quantity: 1,
        price: 9.5,
        product: {
          id: 2,
          name: 'Soup',
          price: 9.5,
          image: null,
          vegeterian: true,
          nuts: false,
          spiciness: 0,
          categoryId: 1,
        },
      },
    ];

    const result = component.normalizeBasketItems(items);

    expect(result.length).toBe(2);
    expect(result[0].quantity).toBe(3);
    expect(result[0].product?.id).toBe(1);
    expect(result[1].quantity).toBe(1);
    expect(result[1].product?.id).toBe(2);
  });

  it('clears all unique products from the cart', () => {
    component.basketItems = [
      {
        quantity: 3,
        price: 10,
        product: {
          id: 1,
          name: 'Salad',
          price: 10,
          image: null,
          vegeterian: false,
          nuts: false,
          spiciness: 1,
          categoryId: 1,
        },
      },
      {
        quantity: 1,
        price: 9.5,
        product: {
          id: 2,
          name: 'Soup',
          price: 9.5,
          image: null,
          vegeterian: true,
          nuts: false,
          spiciness: 0,
          categoryId: 1,
        },
      },
    ];

    component.clearCart();

    expect(restaurantService.deleteFromBasket).toHaveBeenCalledWith(1);
    expect(restaurantService.deleteFromBasket).toHaveBeenCalledWith(2);
    expect(component.basketItems).toEqual([]);
  });

  it('opens checkout form first and clears basket after checkout is submitted', () => {
    component.basketItems = [
      {
        quantity: 1,
        price: 10,
        product: {
          id: 1,
          name: 'Salad',
          price: 10,
          image: null,
          vegeterian: false,
          nuts: false,
          spiciness: 1,
          categoryId: 1,
        },
      },
      {
        quantity: 1,
        price: 9.5,
        product: {
          id: 2,
          name: 'Soup',
          price: 9.5,
          image: null,
          vegeterian: true,
          nuts: false,
          spiciness: 0,
          categoryId: 1,
        },
      },
    ];

    component.placeOrder();

    expect(component.showCheckoutForm).toBe(true);
    expect(restaurantService.deleteFromBasket).not.toHaveBeenCalled();

    component.checkoutData = {
      cardHolder: 'Student User',
      cardNumber: '4242424242424242',
      expiry: '12/30',
      cvc: '123',
    };
    component.completeOrder();

    expect(restaurantService.deleteFromBasket).toHaveBeenCalledWith(1);
    expect(restaurantService.deleteFromBasket).toHaveBeenCalledWith(2);
    expect(component.basketItems).toEqual([]);
    expect(component.showCheckoutForm).toBe(false);
    expect(component.message).toBe('Order completed successfully!');
  });
});
