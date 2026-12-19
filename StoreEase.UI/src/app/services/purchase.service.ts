import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PurchaseService {

  private apiUrl = 'https://localhost:7242/api/Purchases';

  constructor(private http: HttpClient) { }

  getPurchases(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getPurchaseById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  addPurchase(purchase: any): Observable<any> {
    return this.http.post(this.apiUrl, purchase);
  }
}