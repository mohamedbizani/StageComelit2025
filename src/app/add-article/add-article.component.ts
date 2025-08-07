import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { UserService } from '../service/user.service';
import { NotificationManagerService } from '../service/notification-manager-service.service'; // Ajouter cette import
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-add-article',
  templateUrl: './add-article.component.html',
  styleUrls: ['./add-article.component.css']
})
export class AddArticleComponent implements OnInit {
  addArticleForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    public router: Router,
    private fb: FormBuilder,
    private userService: UserService,
    private route: ActivatedRoute,
    private notificationManager: NotificationManagerService,
    public translateService: TranslateService,
    private cdr: ChangeDetectorRef
  ) {
    this.addArticleForm = this.fb.group({
      nom: ['', [Validators.required]],
      type: ['', [Validators.required]],
      dimension: ['', [Validators.required]],
      familleArticleId: ['', [Validators.required]]
    });
  }

  ngOnInit() {
     this.translateService.languageChanged.subscribe(() => {
      this.cdr.detectChanges(); // Forcer la mise à jour de la vue
    });
    // Préremplir les champs à partir des queryParams
    /*this.route.queryParams.subscribe(params => {
      const familleArticleId = params['familleArticleId'];
      const type = params['type'];
      const dimension = params['dimension'];

      if (familleArticleId && type && dimension) {
        this.addArticleForm.patchValue({
          familleArticleId,
          type,
          dimension
        });
      }
    });*/
  }

  onSubmit() {
    if (this.addArticleForm.valid) {
      const articleData = this.addArticleForm.value;
      this.userService.addArticle(articleData).subscribe(
        (response) => {
          this.successMessage = 'Article added successfully.';
          this.errorMessage = '';
          this.addArticleForm.reset();
          // Ajouter une notification après le succès
          this.notificationManager.addNotification(`Article "${articleData.nom}" ajouté avec succès à ${new Date().toLocaleTimeString()}`);
          setTimeout(() => {
            this.successMessage = '';
            this.router.navigate(['/listarticles']);
          }, 2000);
        },
        (error) => {
          this.errorMessage = 'Failed to add article.';
          this.successMessage = '';
          console.error('Error adding article:', error);
          if (error.error && error.error.Message) {
            this.errorMessage += ` Details: ${error.error.Message}`;
          } else if (error.status) {
            this.errorMessage += ` Error: ${error.status} - ${error.statusText}`;
          }
          // Ajouter une notification d'erreur
          this.notificationManager.addNotification(`Échec de l'ajout de l'article "${articleData.nom}" à ${new Date().toLocaleTimeString()}`);
        }
      );
    } else {
      this.addArticleForm.markAllAsTouched();
    }
  }
}