import { ChangeDetectorRef, Component, OnInit } from '@angular/core'; // Ajout de OnInit pour consistance
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../service/user.service';
import { NotificationManagerService } from '../service/notification-manager-service.service'; // Ajouter cette import
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-update-mouvement',
  templateUrl: './update-mouvement.component.html',
  styleUrls: ['./update-mouvement.component.css']
})
export class UpdateMouvementComponent implements OnInit {
  updateMouvementForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  mouvementId: number;

  constructor(
    public router: Router,
    private fb: FormBuilder,
    private userService: UserService,
    private route: ActivatedRoute,
    private notificationManager: NotificationManagerService ,
    public translateService: TranslateService,
    private cdr: ChangeDetectorRef
  ) {
    this.updateMouvementForm = this.fb.group({
      date: ['', [Validators.required]],
      quantite: ['', [Validators.required]],
      type: ['', [Validators.required]],
      destination: ['', [Validators.required]],
      ArticleId: ['', [Validators.required]],
      FournisseurId: ['', [Validators.required]]
    });
    this.mouvementId = +this.route.snapshot.paramMap.get('id')!; // Récupère l'ID depuis la route
  }

  ngOnInit() {
    this.loadMouvement();
    this.translateService.languageChanged.subscribe(() => {
      this.cdr.detectChanges(); // Forcer la mise à jour de la vue
    });
  }

  loadMouvement() {
    this.userService.getMouvementById(this.mouvementId).subscribe(
      (mouvement) => {
        this.updateMouvementForm.patchValue({
          date: mouvement.date,
          quantite: mouvement.quantite,
          type: mouvement.type,
          destination: mouvement.destination,
          ArticleId: mouvement.ArticleId,
          FournisseurId: mouvement.FournisseurId
        });
        // Ajouter une notification après le succès
        this.notificationManager.addNotification(`Données du mouvement ID ${this.mouvementId} chargées avec succès à ${new Date().toLocaleTimeString()}`);
      },
      (error) => {
        this.errorMessage = 'Failed to load Mouvement data.';
        console.error('Error loading mouvement:', error);
        // Ajouter une notification d'erreur
        this.notificationManager.addNotification(`Échec du chargement des données du mouvement ID ${this.mouvementId} à ${new Date().toLocaleTimeString()}`);
      }
    );
  }

  onSubmit() {
    if (this.updateMouvementForm.valid) {
      const mouvement = { id: this.mouvementId, ...this.updateMouvementForm.value };
      this.userService.updateMouvement(this.mouvementId, mouvement).subscribe(
        (response) => {
          this.successMessage = 'Mouvement updated successfully.';
          this.errorMessage = '';
          // Ajouter une notification après le succès
          this.notificationManager.addNotification(`Mouvement ID ${this.mouvementId} (date: ${mouvement.date}, type: ${mouvement.type}) mis à jour avec succès à ${new Date().toLocaleTimeString()}`);
          setTimeout(() => {
            this.successMessage = '';
            this.router.navigate(['/listmouvements']);
          }, 2000);
        },
        (error) => {
          this.errorMessage = 'Failed to update mouvement.';
          this.successMessage = '';
          console.error('Error updating mouvement:', error);
          if (error.error && error.error.Message) {
            this.errorMessage += ` Details: ${error.error.Message}`;
          } else if (error.status) {
            this.errorMessage += ` Error: ${error.status} - ${error.statusText}`;
          }
          // Ajouter une notification d'erreur
          this.notificationManager.addNotification(`Échec de la mise à jour du mouvement ID ${this.mouvementId} (date: ${mouvement.date}, type: ${mouvement.type}) à ${new Date().toLocaleTimeString()}`);
        }
      );
    } else {
      this.updateMouvementForm.markAllAsTouched();
    }
  }
}