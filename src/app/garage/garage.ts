import { Component } from '@angular/core';
import { GaragesService, IGarage } from './garages.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-garage',
  imports: [CommonModule, FormsModule],
  templateUrl: './garage.html',
  styleUrl: './garage.css',
})
export class Garage {
  brand = '';
  postalCode = '';
  garages: IGarage[] = [];
  loading = false;
  errorMessage = '';
  selectedGarage: IGarage | null = null;

  constructor(private garageService: GaragesService) { }

  search() {
    if (!this.brand || !this.postalCode) {
      alert('Veuillez renseigner la marque et le code postal.');
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.garages = [];
    this.selectedGarage = null;

    this.garageService.getGarages(this.brand, this.postalCode).subscribe({
      next: (garages) => {
        console.log('Garages reçus:', garages);
        this.garages = garages;
        this.loading = false;

        if (garages.length > 0) {
          this.selectedGarage = garages[0];
        }
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.errorMessage = 'Erreur lors de la récupération des garages.';
        this.loading = false;
        this.garages = [];
      }
    });
  }

  onGarageSelect(event: any) {
    const garageId = event.target.value;
    this.selectedGarage = this.garages.find(g => g.id === garageId) || null;
  }
}