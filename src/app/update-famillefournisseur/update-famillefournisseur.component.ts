import { ChangeDetectorRef, Component, OnInit } from '@angular/core'; // Ajout de OnInit pour consistance
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../service/user.service';
import { NotificationManagerService } from '../service/notification-manager-service.service'; // Ajouter cette import
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-update-famillefournisseur',
  templateUrl: './update-famillefournisseur.component.html',
  styleUrls: ['./update-famillefournisseur.component.css']
})
export class UpdateFamillefournisseurComponent implements OnInit {
  updateFamilleFournisseurForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  famillefournisseurId: number;

  constructor(
    public router: Router,
    private fb: FormBuilder,
    private userService: UserService,
    private route: ActivatedRoute,
    private notificationManager: NotificationManagerService,
    public translateService: TranslateService,
    private cdr: ChangeDetectorRef
  ) {
    this.updateFamilleFournisseurForm = this.fb.group({
      nom: ['', [Validators.required]]
    });
    this.famillefournisseurId = +this.route.snapshot.paramMap.get('id')!; // Récupère l'ID depuis la route
  }

  ngOnInit() {
    this.loadFamilleFournisseur();
     this.translateService.languageChanged.subscribe(() => {
      this.cdr.detectChanges(); // Forcer la mise à jour de la vue
    });
  }

  loadFamilleFournisseur() {
    this.userService.getFamilleFournisseurById(this.famillefournisseurId).subscribe(
      (famillefournisseur) => {
        this.updateFamilleFournisseurForm.patchValue({
          nom: famillefournisseur.nom,
        });
        // Ajouter une notification après le succès
        this.notificationManager.addNotification(`Données de la famille fournisseur ID ${this.famillefournisseurId} chargées avec succès à ${new Date().toLocaleTimeString()}`);
      },
      (error) => {
        this.errorMessage = 'Failed to load Famille fournisseur data.';
        console.error('Error loading Famille fournisseur:', error);
        // Ajouter une notification d'erreur
        this.notificationManager.addNotification(`Échec du chargement des données de la famille fournisseur ID ${this.famillefournisseurId} à ${new Date().toLocaleTimeString()}`);
      }
    );
  }

  onSubmit() {
    if (this.updateFamilleFournisseurForm.valid) {
      const famillefournisseur = { id: this.famillefournisseurId, ...this.updateFamilleFournisseurForm.value };
      this.userService.updateFamilleFournisseur(this.famillefournisseurId, famillefournisseur).subscribe(
        (response) => {
          this.successMessage = 'Famille Fournisseur updated successfully.';
          this.errorMessage = '';
          // Ajouter une notification après le succès
          this.notificationManager.addNotification(`Famille fournisseur ID ${this.famillefournisseurId} ("${famillefournisseur.nom}") mis à jour avec succès à ${new Date().toLocaleTimeString()}`);
          setTimeout(() => {
            this.successMessage = '';
            this.router.navigate(['/listfamillefournisseurs']);
          }, 2000);
        },
        (error) => {
          this.errorMessage = 'Failed to update Famille fournisseur.';
          this.successMessage = '';
          console.error('Error updating Famille fournisseur:', error);
          if (error.error && error.error.Message) {
            this.errorMessage += ` Details: ${error.error.Message}`;
          } else if (error.status) {
            this.errorMessage += ` Error: ${error.status} - ${error.statusText}`;
          }
          // Ajouter une notification d'erreur
          this.notificationManager.addNotification(`Échec de la mise à jour de la famille fournisseur ID ${this.famillefournisseurId} ("${famillefournisseur.nom}") à ${new Date().toLocaleTimeString()}`);
        }
      );
    } else {
      this.updateFamilleFournisseurForm.markAllAsTouched();
    }
  }
}