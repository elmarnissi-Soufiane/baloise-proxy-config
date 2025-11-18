import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface IGarage {
    id: string;
    name: string;
    postalCode: string;
    promoted?: boolean;
    address: {
        cityFr: string;
        postalCode: string;
        streetFr: string;
    };
    contactDetails: {
        telephoneNumber: string;
        email?: string;
        website?: string;
    };
}

@Injectable({
    providedIn: 'root'
})
export class GaragesService {
    private baseUrl = '/api/find-a-repairer/repairers';

    constructor(private http: HttpClient) { }

    getGarages(brand: string, postalCode: string): Observable<IGarage[]> {
        return this.http.get<any[]>(
            `${this.baseUrl}?brand=${brand}&postalCode=${postalCode}&latitude=50.4511&longitude=4.425533`
        ).pipe(
            map(garages => garages.map(garage => ({
                id: garage.qCode || garage.number?.toString() || '',
                name: garage.name || '',
                postalCode: garage.address?.postalCode || '',
                promoted: garage.promoted || false, // Ajout de promoted
                address: garage.address || { cityFr: '', postalCode: '', streetFr: '' },
                contactDetails: {
                    telephoneNumber: garage.contactDetails?.telephoneNumber || '',
                    email: garage.contactDetails?.email || '',
                    website: garage.contactDetails?.website || ''
                }
            })))
        );
    }
}