import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // Ajout de OnInit
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../service/user.service';
import { Router } from '@angular/router';
import { NotificationManagerService } from '../service/notification-manager-service.service';
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-login-admin',
  templateUrl: './login-admin.component.html',
  styleUrls: ['./login-admin.component.css']
})
export class LoginAdminComponent implements OnInit { // Implémentation de OnInit
  messageCommande = '';
  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private service: UserService,
    private router: Router,
    private notificationManager: NotificationManagerService,
    public translateService: TranslateService,
    private cdr: ChangeDetectorRef
  ) {
    let formControls = {
      username: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required])
    };

    this.loginForm = this.fb.group(formControls);
  }

  ngOnInit() {
    // Initialisation de la langue par défaut (anglais)
    this.translateService.use('en');
    // Abonnement à l'événement de changement de langue
    this.translateService.languageChanged.subscribe(() => {
      this.cdr.detectChanges(); // Forcer la mise à jour de la vue
    });
  }

  get username() { return this.loginForm.get('username'); }
  get password() { return this.loginForm.get('password'); }

  // Méthode pour changer la langue
  changeLanguage(lang: string) {
    this.translateService.use(lang);
    this.cdr.detectChanges(); // Forcer la mise à jour immédiate de la vue
  }

  login() {
    if (this.loginForm.invalid) {
      this.messageCommande = `<div class="alert alert-warning" role="alert">${this.translateService.translate('Missing required field(s)!')}</div>`;
      return;
    }

    const data = this.loginForm.value;
    const loginData = {
      username: data.username,
      password: data.password
    };

    this.service.loginUser(loginData).subscribe(
      res => {
        this.messageCommande = `<div class="alert alert-success" role="alert">${this.translateService.translate('Login successful!')}</div>`;
        console.log('Login successful:', res);
        localStorage.setItem('myToken', res.token || '');
        const role = res.role ? res.role.toLowerCase() : 'user';
        console.log('Detected role:', role);
        localStorage.setItem('role', role);
        localStorage.setItem('username', res.username || 'Guest');
        localStorage.setItem('email', res.email || 'Not available');
        localStorage.setItem('userId', res.id?.toString() || '');
        console.log('Stored email:', localStorage.getItem('email'));
        console.log('userId :', localStorage.getItem('userId'));

        this.notificationManager.addNotification(this.translateService.translate('Login successful'));

        setTimeout(() => {
          if (role === 'admin') {
            this.router.navigate(['/listusers']);
          } else if (role === 'fournisseur' || role === 'user comelit') {
            this.router.navigate(['/receptionetexpedition']);
          } else {
            this.messageCommande = `<div class="alert alert-warning" role="alert">${this.translateService.translate('Role not recognized!')}</div>`;
          }
        }, 2000);
      },
      err => {
        console.log('Login error:', err);
        this.messageCommande = `<div class="alert alert-warning" role="alert">${this.translateService.translate('Service down or invalid credentials!')}</div>`;
      }
    );
  }
}