import { ChangeDetectorRef, Component, OnInit } from '@angular/core'; // Ajout de OnInit pour consistance
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../service/user.service';
import { NotificationManagerService } from '../service/notification-manager-service.service'; // Ajouter cette import
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-update-fournisseur',
  templateUrl: './update-fournisseur.component.html',
  styleUrls: ['./update-fournisseur.component.css']
})
export class UpdateFournisseurComponent implements OnInit {
  updateFournisseurForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  fournisseurId: number;

  constructor(
    public router: Router,
    private fb: FormBuilder,
    private userService: UserService,
    private route: ActivatedRoute,
    private notificationManager: NotificationManagerService,
    public translateService: TranslateService,
    private cdr: ChangeDetectorRef
  ) {
    this.updateFournisseurForm = this.fb.group({
      nom: ['', [Validators.required]],
      contactinfo: ['', [Validators.required]],
      adresse: ['', [Validators.required]],
      famillefournisseurId: ['', [Validators.required]]
    });
    this.fournisseurId = +this.route.snapshot.paramMap.get('id')!; // Récupère l'ID depuis la route
  }

  ngOnInit() {
    this.loadFournisseur();
    this.translateService.languageChanged.subscribe(() => {
      this.cdr.detectChanges(); // Forcer la mise à jour de la vue
    });
  }

  loadFournisseur() {
    this.userService.getFournisseurById(this.fournisseurId).subscribe(
      (fournisseur) => {
        this.updateFournisseurForm.patchValue({
          nom: fournisseur.nom,
          contactinfo: fournisseur.contactinfo,
          adresse: fournisseur.adresse,
          famillefournisseurId: fournisseur.famillefournisseurId, // Optionnel, à ajuster selon votre backend
        });
        // Ajouter une notification après le succès
        this.notificationManager.addNotification(`Données du fournisseur ID ${this.fournisseurId} chargées avec succès à ${new Date().toLocaleTimeString()}`);
      },
      (error) => {
        this.errorMessage = 'Failed to load fournisseur data.';
        console.error('Error loading fournisseur:', error);
        // Ajouter une notification d'erreur
        this.notificationManager.addNotification(`Échec du chargement des données du fournisseur ID ${this.fournisseurId} à ${new Date().toLocaleTimeString()}`);
      }
    );
  }

  onSubmit() {
    if (this.updateFournisseurForm.valid) {
      const fournisseur = { id: this.fournisseurId, ...this.updateFournisseurForm.value };
      this.userService.updateFournisseur(this.fournisseurId, fournisseur).subscribe(
        (response) => {
          this.successMessage = 'Fournisseur updated successfully.';
          this.errorMessage = '';
          // Ajouter une notification après le succès
          this.notificationManager.addNotification(`Fournisseur ID ${this.fournisseurId} ("${fournisseur.nom}") mis à jour avec succès à ${new Date().toLocaleTimeString()}`);
          setTimeout(() => {
            this.successMessage = '';
            this.router.navigate(['/listfournisseurs']);
          }, 2000);
        },
        (error) => {
          this.errorMessage = 'Failed to update fournisseur.';
          this.successMessage = '';
          console.error('Error updating fournisseur:', error);
          if (error.error && error.error.Message) {
            this.errorMessage += ` Details: ${error.error.Message}`;
          } else if (error.status) {
            this.errorMessage += ` Error: ${error.status} - ${error.statusText}`;
          }
          // Ajouter une notification d'erreur
          this.notificationManager.addNotification(`Échec de la mise à jour du fournisseur ID ${this.fournisseurId} ("${fournisseur.nom}") à ${new Date().toLocaleTimeString()}`);
        }
      );
    } else {
      this.updateFournisseurForm.markAllAsTouched();
    }
  }
}