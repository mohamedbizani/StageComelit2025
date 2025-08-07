import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../service/user.service'; // Ajustez le chemin
import { Router } from '@angular/router';
import { TranslateService } from '../service/translate.service';
@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.component.html',
  styleUrls: ['./add-user.component.css']
})
export class AddUserComponent implements OnInit {
  addUserForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(public router: Router, private fb: FormBuilder, private userService: UserService,public translateService: TranslateService,private cdr: ChangeDetectorRef) {
    this.addUserForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      username: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });
  }

  ngOnInit() {
    this.translateService.languageChanged.subscribe(() => {
      this.cdr.detectChanges(); // Forcer la mise à jour de la vue
    });
  }

  onSubmit() {
    if (this.addUserForm.valid) {
      const userData = this.addUserForm.value;
      this.userService.addUser(userData).subscribe(
        (response) => {
          this.successMessage = 'User added successfully.';
          this.errorMessage = '';
          this.addUserForm.reset();
          setTimeout(() => {
            this.successMessage = '';
            this.router.navigate(['/listusers']);
          }, 2000);
        },
        (error) => {
          this.errorMessage = 'Failed to add user.';
          this.successMessage = '';
          console.error('Error adding user:', error);
          if (error.error && error.error.Message) {
            this.errorMessage += ` Details: ${error.error.Message}`;
          } else if (error.status) {
            this.errorMessage += ` Error: ${error.status} - ${error.statusText}`;
          }
        }
      );
    } else {
      this.addUserForm.markAllAsTouched();
    }
  }
}