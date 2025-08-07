import { ChangeDetectorRef, Component, OnInit } from '@angular/core'; // Ajout de OnInit pour consistance
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../service/user.service';
import { NotificationManagerService } from '../service/notification-manager-service.service'; // Ajouter cette import
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-add-famillearticle',
  templateUrl: './add-famillearticle.component.html',
  styleUrls: ['./add-famillearticle.component.css']
})
export class AddFamillearticleComponent implements OnInit {
  addFamilleArticleForm: FormGroup;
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
    this.addFamilleArticleForm = this.fb.group({
      nom: ['', [Validators.required]]
    });
  }

  ngOnInit() {
    this.translateService.languageChanged.subscribe(() => {
      this.cdr.detectChanges(); // Forcer la mise à jour de la vue
    });
  }

  onSubmit() {
    if (this.addFamilleArticleForm.valid) {
      const familleArticleData = this.addFamilleArticleForm.value;
      this.userService.addFamilleArticle(familleArticleData).subscribe(
        (response) => {
          this.successMessage = 'Famille article added successfully.';
          this.errorMessage = '';
          this.addFamilleArticleForm.reset();
          // Ajouter une notification après le succès
          this.notificationManager.addNotification(`Famille article "${familleArticleData.nom}" ajouté avec succès à ${new Date().toLocaleTimeString()}`);
          setTimeout(() => {
            this.successMessage = '';
            this.router.navigate(['/listfamillearticles']);
          }, 2000);
        },
        (error) => {
          this.errorMessage = 'Failed to add Famille article.';
          this.successMessage = '';
          console.error('Error adding Famille article:', error);
          if (error.error && error.error.Message) {
            this.errorMessage += ` Details: ${error.error.Message}`;
          } else if (error.status) {
            this.errorMessage += ` Error: ${error.status} - ${error.statusText}`;
          }
          // Ajouter une notification d'erreur
          this.notificationManager.addNotification(`Échec de l'ajout de la famille article "${familleArticleData.nom}" à ${new Date().toLocaleTimeString()}`);
        }
      );
    } else {
      this.addFamilleArticleForm.markAllAsTouched();
    }
  }
}