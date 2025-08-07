import { ChangeDetectorRef, Component, OnInit } from '@angular/core'; // Ajout de OnInit pour consistance
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../service/user.service';
import { NotificationManagerService } from '../service/notification-manager-service.service'; // Ajouter cette import
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-update-famillearticle',
  templateUrl: './update-famillearticle.component.html',
  styleUrls: ['./update-famillearticle.component.css']
})
export class UpdateFamillearticleComponent implements OnInit {
  updateFamilleArticleForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  famillearticleId: number;

  constructor(
    public router: Router,
    private fb: FormBuilder,
    private userService: UserService,
    private route: ActivatedRoute,
    private notificationManager: NotificationManagerService,
    public translateService: TranslateService,
    private cdr: ChangeDetectorRef
  ) {
    this.updateFamilleArticleForm = this.fb.group({
      nom: ['', [Validators.required]]
    });
    this.famillearticleId = +this.route.snapshot.paramMap.get('id')!; // Récupère l'ID depuis la route
  }

  ngOnInit() {
    this.loadFamilleArticle();
    this.translateService.languageChanged.subscribe(() => {
      this.cdr.detectChanges(); // Forcer la mise à jour de la vue
    });
  }

  loadFamilleArticle() {
    this.userService.getFamilleArticleById(this.famillearticleId).subscribe(
      (famillearticle) => {
        this.updateFamilleArticleForm.patchValue({
          nom: famillearticle.nom,
        });
        // Ajouter une notification après le succès
        this.notificationManager.addNotification(`Données de la famille article ID ${this.famillearticleId} chargées avec succès à ${new Date().toLocaleTimeString()}`);
      },
      (error) => {
        this.errorMessage = 'Failed to load Famille Article data.';
        console.error('Error loading Famille article:', error);
        // Ajouter une notification d'erreur
        this.notificationManager.addNotification(`Échec du chargement des données de la famille article ID ${this.famillearticleId} à ${new Date().toLocaleTimeString()}`);
      }
    );
  }

  onSubmit() {
    if (this.updateFamilleArticleForm.valid) {
      const famillearticle = { id: this.famillearticleId, ...this.updateFamilleArticleForm.value };
      this.userService.updateFamilleArticle(this.famillearticleId, famillearticle).subscribe(
        (response) => {
          this.successMessage = 'Famille Article updated successfully.';
          this.errorMessage = '';
          // Ajouter une notification après le succès
          this.notificationManager.addNotification(`Famille article ID ${this.famillearticleId} ("${famillearticle.nom}") mis à jour avec succès à ${new Date().toLocaleTimeString()}`);
          setTimeout(() => {
            this.successMessage = '';
            this.router.navigate(['/listfamillearticles']);
          }, 2000);
        },
        (error) => {
          this.errorMessage = 'Failed to update Famille Article.';
          this.successMessage = '';
          console.error('Error updating Famille Article:', error);
          if (error.error && error.error.Message) {
            this.errorMessage += ` Details: ${error.error.Message}`;
          } else if (error.status) {
            this.errorMessage += ` Error: ${error.status} - ${error.statusText}`;
          }
          // Ajouter une notification d'erreur
          this.notificationManager.addNotification(`Échec de la mise à jour de la famille article ID ${this.famillearticleId} ("${famillearticle.nom}") à ${new Date().toLocaleTimeString()}`);
        }
      );
    } else {
      this.updateFamilleArticleForm.markAllAsTouched();
    }
  }
}