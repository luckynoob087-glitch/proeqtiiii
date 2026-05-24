import { of } from 'rxjs';
import { ProductsPageComponent } from './products-page.component';

describe('ProductsPageComponent', () => {
  let component: ProductsPageComponent;
  let restaurantService: {
    addToBasket: ReturnType<typeof vi.fn>;
    getBasket: ReturnType<typeof vi.fn>;
    updateBasket: ReturnType<typeof vi.fn>;
  };
  let router: { navigate: ReturnType<typeof vi.fn> };
  let isLoggedIn = false;

  beforeEach(() => {
    restaurantService = {
      addToBasket: vi.fn(() => of({})),
      getBasket: vi.fn(() => of([])),
      updateBasket: vi.fn(() => of({})),
    };
    router = {
      navigate: vi.fn(),
    };

    component = new ProductsPageComponent(
      restaurantService as any,
      { isLoggedIn: () => isLoggedIn } as any,
      router as any,
      { markForCheck: vi.fn() } as any,
    );
  });

  it('redirects to login instead of adding to basket when logged out', () => {
    component.addToBasket({
      id: 1,
      name: 'Salad',
      price: 10,
      image: null,
      vegeterian: false,
      nuts: false,
      spiciness: 1,
      categoryId: 1,
    });

    expect(restaurantService.addToBasket).not.toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('adds a new product when it is not already in the basket', () => {
    isLoggedIn = true;

    component.addToBasket({
      id: 1,
      name: 'Salad',
      price: 10,
      image: null,
      vegeterian: false,
      nuts: false,
      spiciness: 1,
      categoryId: 1,
    });

    expect(restaurantService.getBasket).toHaveBeenCalled();
    expect(restaurantService.addToBasket).toHaveBeenCalledWith({
      productId: 1,
      quantity: 1,
      price: 10,
    });
    expect(restaurantService.updateBasket).not.toHaveBeenCalled();
  });

  it('updates quantity instead of creating another row when product already exists', () => {
    isLoggedIn = true;
    restaurantService.getBasket.mockReturnValue(
      of([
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
      ]),
    );

    component.addToBasket({
      id: 1,
      name: 'Salad',
      price: 10,
      image: null,
      vegeterian: false,
      nuts: false,
      spiciness: 1,
      categoryId: 1,
    });

    expect(restaurantService.updateBasket).toHaveBeenCalledWith({
      productId: 1,
      quantity: 3,
      price: 10,
    });
    expect(restaurantService.addToBasket).not.toHaveBeenCalled();
  });
});
