import { ChangeDetectorRef, Component, OnInit } from '@angular/core'; // Ajout de OnInit pour consistance
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../service/user.service';
import { NotificationManagerService } from '../service/notification-manager-service.service'; // Ajouter cette import
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-update-article',
  templateUrl: './update-article.component.html',
  styleUrls: ['./update-article.component.css']
})
export class UpdateArticleComponent implements OnInit {
  updateArticleForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  articleId: number;

  constructor(
    public router: Router,
    private fb: FormBuilder,
    private userService: UserService,
    private route: ActivatedRoute,
    private notificationManager: NotificationManagerService ,
    public translateService: TranslateService,
    private cdr: ChangeDetectorRef
  ) {
    this.updateArticleForm = this.fb.group({
      nom: ['', [Validators.required]],
      type: ['', [Validators.required]],
      dimension: ['', [Validators.required]],
      familleArticleId: ['', [Validators.required]]
    });
    this.articleId = +this.route.snapshot.paramMap.get('id')!; // Récupère l'ID depuis la route
  }

  ngOnInit() {
    this.loadArticle();
    this.translateService.languageChanged.subscribe(() => {
      this.cdr.detectChanges(); // Forcer la mise à jour de la vue
    });
  }

  loadArticle() {
    this.userService.getArticleById(this.articleId).subscribe(
      (article) => {
        this.updateArticleForm.patchValue({
          nom: article.nom,
          type: article.type,
          dimension: article.dimension,
          familleArticleId: article.familleArticleId, // Optionnel, à ajuster selon votre backend
        });
        // Ajouter une notification après le succès
        this.notificationManager.addNotification(`Données de l'article ID ${this.articleId} chargées avec succès à ${new Date().toLocaleTimeString()}`);
      },
      (error) => {
        this.errorMessage = 'Failed to load article data.';
        console.error('Error loading article:', error);
        // Ajouter une notification d'erreur
        this.notificationManager.addNotification(`Échec du chargement des données de l'article ID ${this.articleId} à ${new Date().toLocaleTimeString()}`);
      }
    );
  }

  onSubmit() {
    if (this.updateArticleForm.valid) {
      const article = { id: this.articleId, ...this.updateArticleForm.value };
      this.userService.updateArticle(this.articleId, article).subscribe(
        (response) => {
          this.successMessage = 'Article updated successfully.';
          this.errorMessage = '';
          // Ajouter une notification après le succès
          this.notificationManager.addNotification(`Article ID ${this.articleId} ("${article.nom}") mis à jour avec succès à ${new Date().toLocaleTimeString()}`);
          setTimeout(() => {
            this.successMessage = '';
            this.router.navigate(['/listarticles']);
          }, 2000);
        },
        (error) => {
          this.errorMessage = 'Failed to update article.';
          this.successMessage = '';
          console.error('Error updating article:', error);
          if (error.error && error.error.Message) {
            this.errorMessage += ` Details: ${error.error.Message}`;
          } else if (error.status) {
            this.errorMessage += ` Error: ${error.status} - ${error.statusText}`;
          }
          // Ajouter une notification d'erreur
          this.notificationManager.addNotification(`Échec de la mise à jour de l'article ID ${this.articleId} ("${article.nom}") à ${new Date().toLocaleTimeString()}`);
        }
      );
    } else {
      this.updateArticleForm.markAllAsTouched();
    }
  }
}