import { Component } from '@angular/core';
import { Repairer, RepairerService } from '../test-repairer/repairer.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-garage-search',
  imports: [CommonModule, FormsModule],
  templateUrl: './garage-search.html',
  styleUrl: './garage-search.css',
})
export class GarageSearch {

  brand: string = '';
  postalCode: string = '';

  garages: Repairer[] = [];
  selectedGarage: string = '';

  loading = false;
  error = '';

  constructor(private repairerService: RepairerService) { }

  searchGarages() {
    this.error = '';
    this.loading = true;
    this.garages = [];

    this.repairerService.findRepairersByPostalCode(this.brand, this.postalCode)
      .subscribe({
        next: (data) => {
          this.garages = data;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Erreur lors de la récupération des garages.';
          this.loading = false;
        }
      });
  }

}
