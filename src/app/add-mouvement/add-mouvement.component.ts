import { ChangeDetectorRef, Component, OnInit } from '@angular/core'; // Ajout de OnInit pour consistance
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../service/user.service';
import { NotificationManagerService } from '../service/notification-manager-service.service'; // Ajouter cette import
import { TranslateService } from '../service/translate.service';
@Component({
  selector: 'app-add-mouvement',
  templateUrl: './add-mouvement.component.html',
  styleUrls: ['./add-mouvement.component.css']
})
export class AddMouvementComponent implements OnInit {
  addMouvementForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    public router: Router,
    private fb: FormBuilder,
    private userService: UserService,
    private notificationManager: NotificationManagerService,
    public translateService: TranslateService,
    private cdr: ChangeDetectorRef
  ) {
    this.addMouvementForm = this.fb.group({
      date: ['', [Validators.required]],
      quantite: ['', [Validators.required]],
      type: ['', [Validators.required]],
      destination: ['', [Validators.required]],
      ArticleId: ['', [Validators.required]],
      FournisseurId: ['', [Validators.required]]
    });
  }

  ngOnInit() {
    this.translateService.languageChanged.subscribe(() => {
      this.cdr.detectChanges(); // Forcer la mise à jour de la vue
    });
  }

  onSubmit() {
    if (this.addMouvementForm.valid) {
      const mouvementData = this.addMouvementForm.value;
      this.userService.addMouvement(mouvementData).subscribe(
        (response) => {
          this.successMessage = 'Mouvement added successfully.';
          this.errorMessage = '';
          this.addMouvementForm.reset();
          // Ajouter une notification après le succès
          this.notificationManager.addNotification(`Mouvement du ${mouvementData.date} (type: ${mouvementData.type}) ajouté avec succès à ${new Date().toLocaleTimeString()}`);
          setTimeout(() => {
            this.successMessage = '';
            this.router.navigate(['/listmouvements']);
          }, 2000);
        },
        (error) => {
          this.errorMessage = 'Failed to add mouvement.';
          this.successMessage = '';
          console.error('Error adding mouvement:', error);
          if (error.error && error.error.Message) {
            this.errorMessage += ` Details: ${error.error.Message}`;
          } else if (error.status) {
            this.errorMessage += ` Error: ${error.status} - ${error.statusText}`;
          }
          // Ajouter une notification d'erreur
          this.notificationManager.addNotification(`Échec de l'ajout du mouvement du ${mouvementData.date} (type: ${mouvementData.type}) à ${new Date().toLocaleTimeString()}`);
        }
      );
    } else {
      this.addMouvementForm.markAllAsTouched();
    }
  }
}