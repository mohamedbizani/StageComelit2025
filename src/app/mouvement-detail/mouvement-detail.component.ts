import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Mouvement } from '../Entites/Mouvement';

@Component({
  selector: 'app-mouvement-detail',
  template: `
    <h2 mat-dialog-title>Mouvement Details</h2>
    <mat-dialog-content>
      <p><strong>ID:</strong> {{ data?.id }}</p>
      <p><strong>Date:</strong> {{ data?.date | date }}</p>
      <p><strong>Quantité:</strong> {{ data?.quantite }}</p>
      <p><strong>Type:</strong> {{ data?.type }}</p>
      <p><strong>Destination:</strong> {{ data?.destination }}</p>
      <p><strong>Article ID:</strong> {{ data?.ArticleId }}</p>
      <p><strong>Fournisseur ID:</strong> {{ data?.FournisseurId }}</p>
    </mat-dialog-content>
    <mat-dialog-actions>
      <button mat-button (click)="onClose()">Close</button>
    </mat-dialog-actions>
  `,
  styles: [`
    mat-dialog-content {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
  `]
})
export class MouvementDetailComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: Mouvement | null) {}

  onClose(): void {
    this.data = null; // Réinitialisation explicite maintenant valide
  }
}