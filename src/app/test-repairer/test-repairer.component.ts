// test-repairer.component.ts
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RepairerService, Repairer } from './repairer.service';

@Component({
  selector: 'app-test-repairer',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule  // ← IMPORTANT pour standalone
  ],
  templateUrl: './test-repairer.component.html',
  styleUrl: './test-repairer.component.css'
})
export class TestRepairerComponent implements OnInit {
  // Test 1
  brandsResult: string[] | null = null;
  brandsError: string = '';

  // Test 2
  testPostalCode: string = '6000';
  cityResult: any = null;
  cityError: string = '';

  // Test 3
  testBrand: string = 'PEUGEOT';
  testPostalCodeGarage: string = '6000';
  garagesResult: Repairer[] | null = null;
  garagesError: string = '';
  loadingGarages: boolean = false;

  constructor(private repairerService: RepairerService) { }

  ngOnInit() {
    console.log('🔧 Composant de test chargé');
    console.log('💡 Ouvrez la Console (F12) pour voir les détails des requêtes');
  }

  testGetBrands() {
    console.log('🚀 Test getBrands()...');
    this.brandsResult = null;
    this.brandsError = '';

    this.repairerService.getBrands().subscribe({
      next: (brands) => {
        console.log('✅ Marques récupérées:', brands);
        this.brandsResult = brands;
      },
      error: (error) => {
        console.error('❌ Erreur getBrands:', error);
        this.brandsError = this.getErrorMessage(error);
      }
    });
  }

  testGetCity() {
    if (!this.testPostalCode) {
      alert('Entrez un code postal');
      return;
    }

    console.log('🚀 Test getCitiesByPostalCode() avec:', this.testPostalCode);
    this.cityResult = null;
    this.cityError = '';

    this.repairerService.getCitiesByPostalCode(this.testPostalCode).subscribe({
      next: (cities) => {
        console.log('✅ Villes récupérées:', cities);
        if (cities && cities.length > 0) {
          this.cityResult = cities[0];
        } else {
          this.cityError = 'Aucune ville trouvée pour ce code postal';
        }
      },
      error: (error) => {
        console.error('❌ Erreur getCitiesByPostalCode:', error);
        this.cityError = this.getErrorMessage(error);
      }
    });
  }

  testFindRepairers() {
    if (!this.testBrand || !this.testPostalCodeGarage) {
      alert('Sélectionnez une marque et entrez un code postal');
      return;
    }

    console.log('🚀 Test findRepairersByPostalCode() avec:', this.testBrand, this.testPostalCodeGarage);
    this.garagesResult = null;
    this.garagesError = '';
    this.loadingGarages = true;

    this.repairerService.findRepairersByPostalCode(
      this.testBrand,
      this.testPostalCodeGarage
    ).subscribe({
      next: (garages) => {
        console.log('✅ Garages récupérés:', garages);
        this.garagesResult = garages;
        this.loadingGarages = false;
      },
      error: (error) => {
        console.error('❌ Erreur findRepairersByPostalCode:', error);
        this.garagesError = this.getErrorMessage(error);
        this.loadingGarages = false;
      }
    });
  }

  private getErrorMessage(error: any): string {
    if (error.status === 0) {
      return 'Erreur CORS - Le serveur bloque la requête. Vous devez utiliser un proxy ou un backend.';
    }
    if (error.error && error.error.message) {
      return error.error.message;
    }
    if (error.message) {
      return error.message;
    }
    return 'Une erreur inconnue est survenue';
  }
}