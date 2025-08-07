import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../service/user.service'; // Ajustez le chemin
import { NotificationManagerService } from '../service/notification-manager-service.service'; // Ajouter cette import
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-update-user',
  templateUrl: './update-user.component.html',
  styleUrls: ['./update-user.component.css']
})
export class UpdateUserComponent implements OnInit {
  updateUserForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  userId: number;

  constructor(
    public router: Router,
    private fb: FormBuilder,
    private userService: UserService,
    private route: ActivatedRoute,
    private notificationManager: NotificationManagerService ,
    public translateService: TranslateService,
    private cdr: ChangeDetectorRef
  ) {
    this.updateUserForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      username: ['', [Validators.required]],
      password: [''] // Pas requis pour la mise à jour, optionnel
    });
    this.userId = +this.route.snapshot.paramMap.get('id')!; // Récupère l'ID depuis la route
  }

  ngOnInit() {
    this.loadUser();
    this.translateService.languageChanged.subscribe(() => {
      this.cdr.detectChanges(); // Forcer la mise à jour de la vue
    });
  }

  loadUser() {
    this.userService.getUserById(this.userId).subscribe(
      (user) => {
        this.updateUserForm.patchValue({
          email: user.email,
          username: user.username,
          password: user.password // Optionnel, à ajuster selon votre backend
        });
        // Ajouter une notification après le succès
        this.notificationManager.addNotification(`Données de l'utilisateur ID ${this.userId} chargées avec succès à ${new Date().toLocaleTimeString()}`);
      },
      (error) => {
        this.errorMessage = 'Failed to load user data.';
        console.error('Error loading user:', error);
        // Ajouter une notification d'erreur
        this.notificationManager.addNotification(`Échec du chargement des données de l'utilisateur ID ${this.userId} à ${new Date().toLocaleTimeString()}`);
      }
    );
  }

  onSubmit() {
    if (this.updateUserForm.valid) {
      const user = { id: this.userId, ...this.updateUserForm.value };
      this.userService.updateUser(this.userId, user).subscribe(
        (response) => {
          this.successMessage = 'User updated successfully.';
          this.errorMessage = '';
          // Ajouter une notification après le succès
          this.notificationManager.addNotification(`Utilisateur ID ${this.userId} ("${user.username}") mis à jour avec succès à ${new Date().toLocaleTimeString()}`);
          setTimeout(() => {
            this.successMessage = '';
            this.router.navigate(['/listusers']);
          }, 2000);
        },
        (error) => {
          this.errorMessage = 'Failed to update user.';
          this.successMessage = '';
          console.error('Error updating user:', error);
          if (error.error && error.error.Message) {
            this.errorMessage += ` Details: ${error.error.Message}`;
          } else if (error.status) {
            this.errorMessage += ` Error: ${error.status} - ${error.statusText}`;
          }
          // Ajouter une notification d'erreur
          this.notificationManager.addNotification(`Échec de la mise à jour de l'utilisateur ID ${this.userId} ("${user.username}") à ${new Date().toLocaleTimeString()}`);
        }
      );
    } else {
      this.updateUserForm.markAllAsTouched();
    }
  }
}