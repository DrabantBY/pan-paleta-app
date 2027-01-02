import { inject, Service } from '@angular/core';
import { BaseCrudApiService } from '@libs/services';
import type { Observable } from 'rxjs';
import type { User } from '../types';

@Service()
export class AuthApiService {
  private readonly apiService = inject(BaseCrudApiService);

  signup(data: User.AuthDto): Observable<User.BodyDto> {
    return this.apiService.create<User.BodyDto>('api/signup', data);
  }

  signin(data: User.AuthDto): Observable<User.BodyDto> {
    return this.apiService.create<User.BodyDto>('api/signin', data);
  }

  logout(): Observable<void> {
    return this.apiService.create<void>('api/logout');
  }

  session(): Observable<User.AuthDto | null> {
    return this.apiService.read<User.AuthDto | null>('api/session');
  }
}
