import { Service } from '@angular/core';

@Service()
export class LocalStorageService {
  getValue<T>(key: string, initialValue: T | null = null): T | null {
    const value = localStorage.getItem(key);
    if (value === null) return initialValue;
    let result: T | null = null;
    try {
      result = JSON.parse(value);
    } catch {
      throw new Error('Local storage parsing error');
    }
    return result;
  }

  setValue(key: string, value: unknown): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  deleteValue(key: string): void {
    localStorage.removeItem(key);
  }
}
