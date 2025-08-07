import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // Ajout de ChangeDetectorRef
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../service/user.service';
import { Router } from '@angular/router';
import { Role } from '../Entites/Role'; // Ajustez le chemin
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { TranslateService } from '../service/translate.service';

// Interface pour la réponse de addUser
interface UserResponse {
  id?: number; // ID de l'utilisateur créé
  message?: string; // Message de succès ou d'erreur
}

@Component({
  selector: 'app-register-admin',
  templateUrl: './register-admin.component.html',
  styleUrls: ['./register-admin.component.css']
})
export class RegisterAdminComponent implements OnInit {
  registerForm: FormGroup;
  message: string = '';
  roles: Role[] = [];
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    public translateService: TranslateService,
    private cdr: ChangeDetectorRef // Injecté pour forcer la mise à jour de la vue
  ) {
    this.registerForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
      roleId: ['', [Validators.required]]
    });
  }

  ngOnInit() {
    // Initialisation de la langue par défaut (anglais)
    this.translateService.use('en');
    // Abonnement à l'événement de changement de langue
    this.translateService.languageChanged.subscribe(() => {
      this.cdr.detectChanges(); // Forcer la mise à jour de la vue
    });
    this.loadRoles();
  }

  loadRoles() {
    this.userService.getRoles().subscribe(
      (data: Role[]) => {
        console.log('Roles received:', data);
        this.roles = data;
        if (!this.roles.length) {
          this.errorMessage = this.translateService.translate('No roles available.');
        }
      },
      (error) => {
        console.error('Error loading roles:', error);
        this.errorMessage = this.translateService.translate('Failed to load roles. Please try again later.');
      }
    );
  }

  // Méthode pour changer la langue
  changeLanguage(lang: string) {
    this.translateService.use(lang);
    this.cdr.detectChanges(); // Forcer la mise à jour immédiate de la vue
  }

  register() {
    if (this.registerForm.invalid) {
      this.message = `<div class="alert alert-warning" role="alert">${this.translateService.translate('Please fill all required fields correctly!')}</div>`;
      return;
    }

    const registerData = {
      email: this.registerForm.value.email,
      username: this.registerForm.value.username,
      password: this.registerForm.value.password
    };

    this.userService.addUser(registerData).pipe(
      catchError(error => {
        console.error('Registration error:', error);
        this.message = `<div class="alert alert-danger" role="alert">${this.translateService.translate('Registration failed! Please try again.')}</div>`;
        return throwError(() => error);
      })
    ).subscribe(
      (response: UserResponse) => {
        console.log('Registration response:', response);
        if (response && response.id) {
          const userId = response.id;
          this.assignRole(userId, this.registerForm.value.roleId);
        } else {
          this.message = `<div class="alert alert-danger" role="alert">${this.translateService.translate('Registration succeeded, but no user ID returned.')}</div>`;
        }
      }
    );
  }

  assignRole(userId: number, roleId: number) {
    this.userService.assignRole(userId, roleId).subscribe(
      () => {
        this.message = `<div class="alert alert-success" role="alert">${this.translateService.translate('Registration successful and role assigned!')}</div>`;
        this.errorMessage = '';
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      (error) => {
        console.error('Error assigning role:', error);
        this.errorMessage = this.translateService.translate('Failed to assign role.');
      }
    );
  }

  get email() { return this.registerForm.get('email'); }
  get username() { return this.registerForm.get('username'); }
  get password() { return this.registerForm.get('password'); }
  get roleId() { return this.registerForm.get('roleId'); }
}