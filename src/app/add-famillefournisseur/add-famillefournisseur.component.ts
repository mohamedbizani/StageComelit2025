import { ChangeDetectorRef, Component, OnInit } from '@angular/core'; // Ajout de OnInit pour consistance
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../service/user.service';
import { NotificationManagerService } from '../service/notification-manager-service.service'; // Ajouter cette import
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-add-famillefournisseur',
  templateUrl: './add-famillefournisseur.component.html',
  styleUrls: ['./add-famillefournisseur.component.css']
})
export class AddFamillefournisseurComponent implements OnInit {
  addFamilleFournisseurForm: FormGroup;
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
    this.addFamilleFournisseurForm = this.fb.group({
      nom: ['', [Validators.required]]
    });
  }

  ngOnInit() {
    this.translateService.languageChanged.subscribe(() => {
      this.cdr.detectChanges(); // Forcer la mise à jour de la vue
    });
  }

  onSubmit() {
    if (this.addFamilleFournisseurForm.valid) {
      const familleFournisseurData = this.addFamilleFournisseurForm.value;
      this.userService.addFamilleFournisseur(familleFournisseurData).subscribe(
        (response) => {
          this.successMessage = 'Famille fournisseur added successfully.';
          this.errorMessage = '';
          this.addFamilleFournisseurForm.reset();
          // Ajouter une notification après le succès
          this.notificationManager.addNotification(`Famille fournisseur "${familleFournisseurData.nom}" ajouté avec succès à ${new Date().toLocaleTimeString()}`);
          setTimeout(() => {
            this.successMessage = '';
            this.router.navigate(['/listfamillefournisseurs']);
          }, 2000);
        },
        (error) => {
          this.errorMessage = 'Failed to add Famille fournisseur.';
          this.successMessage = '';
          console.error('Error adding Famille fournisseur:', error);
          if (error.error && error.error.Message) {
            this.errorMessage += ` Details: ${error.error.Message}`;
          } else if (error.status) {
            this.errorMessage += ` Error: ${error.status} - ${error.statusText}`;
          }
          // Ajouter une notification d'erreur
          this.notificationManager.addNotification(`Échec de l'ajout de la famille fournisseur "${familleFournisseurData.nom}" à ${new Date().toLocaleTimeString()}`);
        }
      );
    } else {
      this.addFamilleFournisseurForm.markAllAsTouched();
    }
  }
}