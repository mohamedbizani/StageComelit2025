import { ChangeDetectorRef, Component, OnInit } from '@angular/core'; // Ajout de OnInit pour consistance
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../service/user.service';
import { NotificationManagerService } from '../service/notification-manager-service.service'; // Ajouter cette import
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-add-fournisseur',
  templateUrl: './add-fournisseur.component.html',
  styleUrls: ['./add-fournisseur.component.css']
})
export class AddFournisseurComponent implements OnInit {
  addFournisseurForm: FormGroup;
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
    this.addFournisseurForm = this.fb.group({
      nom: ['', [Validators.required]],
      contactinfo: ['', [Validators.required]],
      adresse: ['', [Validators.required]],
      famillefournisseurId: ['', [Validators.required]]
    });
  }

  ngOnInit() {
    this.translateService.languageChanged.subscribe(() => {
      this.cdr.detectChanges(); // Forcer la mise à jour de la vue
    });
  }

  onSubmit() {
    if (this.addFournisseurForm.valid) {
      const fournisseurData = this.addFournisseurForm.value;
      this.userService.addFournisseur(fournisseurData).subscribe(
        (response) => {
          this.successMessage = 'Fournisseur added successfully.';
          this.errorMessage = '';
          this.addFournisseurForm.reset();
          // Ajouter une notification après le succès
          this.notificationManager.addNotification(`Fournisseur "${fournisseurData.nom}" ajouté avec succès à ${new Date().toLocaleTimeString()}`);
          setTimeout(() => {
            this.successMessage = '';
            this.router.navigate(['/listfournisseurs']);
          }, 2000);
        },
        (error) => {
          this.errorMessage = 'Failed to add fournisseur.';
          this.successMessage = '';
          console.error('Error adding fournisseur:', error);
          if (error.error && error.error.Message) {
            this.errorMessage += ` Details: ${error.error.Message}`;
          } else if (error.status) {
            this.errorMessage += ` Error: ${error.status} - ${error.statusText}`;
          }
          // Ajouter une notification d'erreur
          this.notificationManager.addNotification(`Échec de l'ajout du fournisseur "${fournisseurData.nom}" à ${new Date().toLocaleTimeString()}`);
        }
      );
    } else {
      this.addFournisseurForm.markAllAsTouched();
    }
  }
}