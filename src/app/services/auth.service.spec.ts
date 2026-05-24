import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();

    TestBed.configureTestingModule({
      providers: [AuthService, provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    localStorage.clear();
  });

  it('logs in with phone number and password', () => {
    service.login({ phoneNumber: '555123456', password: 'secret' }).subscribe();

    const request = http.expectOne('https://rentcar.stepprojects.ge/api/Users/login');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      phoneNumber: '555123456',
      password: 'secret',
    });

    request.flush({});

    expect(localStorage.getItem('user_phone')).toBe('555123456');
    expect(service.isLoggedIn()).toBe(true);
  });

  it('registers with the API user fields and does not send confirmPassword', () => {
    service
      .register({
        phoneNumber: '555123456',
        password: 'secret',
        confirmPassword: 'secret',
        email: 'student@example.com',
        firstName: 'Student',
        lastName: 'User',
        role: 'user',
      })
      .subscribe();

    const request = http.expectOne('https://rentcar.stepprojects.ge/api/Users/register');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      phoneNumber: '555123456',
      password: 'secret',
      email: 'student@example.com',
      firstName: 'Student',
      lastName: 'User',
      role: 'user',
    });

    request.flush({});
  });
});
