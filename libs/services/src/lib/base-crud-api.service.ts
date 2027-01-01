import { HttpClient, type HttpClientCommonOptions } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import type { Observable } from 'rxjs';

type CrudApiOptions = Pick<HttpClientCommonOptions, 'params' | 'headers' | 'withCredentials'>;

@Service()
export class BaseCrudApiService {
  private readonly http = inject(HttpClient);

  read<T>(url: string, options?: CrudApiOptions): Observable<T> {
    return this.http.get<T>(url, options);
  }

  create<T>(url: string, body?: unknown, options?: CrudApiOptions): Observable<T> {
    return this.http.post<T>(url, body, options);
  }

  update<T>(url: string, body: unknown, options?: CrudApiOptions): Observable<T> {
    return this.http.put<T>(url, body, options);
  }

  delete<T>(url: string, options?: CrudApiOptions): Observable<T> {
    return this.http.delete<T>(url, options);
  }
}
