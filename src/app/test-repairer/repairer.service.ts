// repairer.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

// Interfaces
export interface City {
    id: string;
    names: { FRA: string; NLD: string };
    mainNames: { FRA: string };
    postalCode: string;
    coordinates: { longitude: number; latitude: number };
}

export interface ContactDetails {
    website: string;
    email: string;
    telephoneNumber: string;
}

export interface Address {
    cityFr: string;
    cityNl: string;
    postalCode: string;
    poBox: string;
    houseNumber: string;
    streetFr: string;
    streetNl: string;
}

export interface Repairer {
    brands: {
        allBrands: boolean;
        excluded: string[];
        included: string[];
    };
    coordinates: { latitude: number; longitude: number };
    openingDays: {
        Monday: string;
        Tuesday: string;
        Wednesday: string;
        Thursday: string;
        Friday: string;
        Saturday: string;
        Sunday: string;
    };
    contactDetails: ContactDetails;
    address: Address;
    promoted: boolean;
    type: string;
    name: string;
    qCode: string;
    number: number;
}

@Injectable({
    providedIn: 'root'  // Important pour standalone
})
export class RepairerService {
    // URL avec proxy activé
    private baseUrl = '/api';

    // URL directe (sans proxy) - commentée car CORS bloque
    // private baseUrl = 'https://www.trouvezunreparateur.be/api';

    constructor(private http: HttpClient) { }

    getCitiesByPostalCode(postalCode: string): Observable<City[]> {
        const url = `${this.baseUrl}/address/cities`;
        const params = new HttpParams().set('filter', postalCode);
        return this.http.get<City[]>(url, { params }).pipe(
            catchError(error => {
                console.error('Erreur getCitiesByPostalCode:', error);
                return throwError(() => error);
            })
        );
    }

    getBrands(): Observable<string[]> {
        const url = `${this.baseUrl}/find-a-repairer/brands`;
        return this.http.get<string[]>(url).pipe(
            catchError(error => {
                console.error('Erreur getBrands:', error);
                return throwError(() => error);
            })
        );
    }

    findRepairers(
        brand: string,
        postalCode: string,
        latitude: number,
        longitude: number
    ): Observable<Repairer[]> {
        const url = `${this.baseUrl}/find-a-repairer/repairers`;
        const params = new HttpParams()
            .set('brand', brand)
            .set('postalCode', postalCode)
            .set('latitude', latitude.toString())
            .set('longitude', longitude.toString());

        return this.http.get<Repairer[]>(url, { params }).pipe(
            catchError(error => {
                console.error('Erreur findRepairers:', error);
                return throwError(() => error);
            })
        );
    }

    findRepairersByPostalCode(brand: string, postalCode: string): Observable<Repairer[]> {
        return new Observable(observer => {
            this.getCitiesByPostalCode(postalCode).subscribe({
                next: (cities) => {
                    if (cities && cities.length > 0) {
                        const city = cities[0];
                        const { latitude, longitude } = city.coordinates;

                        this.findRepairers(brand, postalCode, latitude, longitude).subscribe({
                            next: (repairers) => {
                                observer.next(repairers);
                                observer.complete();
                            },
                            error: (error) => observer.error(error)
                        });
                    } else {
                        observer.error(new Error('Aucune ville trouvée'));
                    }
                },
                error: (error) => observer.error(error)
            });
        });
    }
}