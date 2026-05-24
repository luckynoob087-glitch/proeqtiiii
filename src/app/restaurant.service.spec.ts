import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { RestaurantService } from './restaurant.service';

describe('RestaurantService', () => {
  let service: RestaurantService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [RestaurantService, provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(RestaurantService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('adds a product to the basket with the Swagger BasketPostDto shape', () => {
    service.addToBasket({ productId: 7, quantity: 1, price: 12 }).subscribe();

    const request = http.expectOne('https://restaurant.stepprojects.ge/api/Baskets/AddToBasket');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      productId: 7,
      quantity: 1,
      price: 12,
    });

    request.flush({});
  });

  it('updates a basket item with productId quantity and price', () => {
    service.updateBasket({ productId: 7, quantity: 3, price: 12 }).subscribe();

    const request = http.expectOne('https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket');
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({
      productId: 7,
      quantity: 3,
      price: 12,
    });

    request.flush({});
  });

  it('deletes a basket product by product id', () => {
    service.deleteFromBasket(7).subscribe();

    const request = http.expectOne(
      'https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/7',
    );
    expect(request.request.method).toBe('DELETE');

    request.flush({});
  });
});
