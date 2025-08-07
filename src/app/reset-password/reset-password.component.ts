import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../service/user.service';
import { Router } from '@angular/router';
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent {
  resetPasswordForm: FormGroup;
  message = '';

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    public translateService: TranslateService
  ) {
    this.resetPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      token: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  get email() { return this.resetPasswordForm.get('email'); }
  get token() { return this.resetPasswordForm.get('token'); }
  get password() { return this.resetPasswordForm.get('password'); }

 resetPassword() {
  if (this.resetPasswordForm.invalid) {
    this.message = '<div class="alert alert-warning" role="alert">Please fill all fields correctly!</div>';
    return;
  }

  const resetData = {
    Email: this.resetPasswordForm.value.email,
    Token: this.resetPasswordForm.value.token,
    NewPassword: this.resetPasswordForm.value.password
  };

  console.log('Sending reset data:', JSON.stringify(resetData, null, 2));
  this.userService.resetPassword(resetData).subscribe(
    response => {
      console.log('Reset response:', response);
      this.message = '<div class="alert alert-success" role="alert">Password reset successfully! Redirecting to login...</div>';
      setTimeout(() => this.router.navigate(['/login']), 3000);
    },
    error => {
      console.error('Reset password error:', error);
      this.message = '<div class="alert alert-danger" role="alert">Failed to reset password.</div>';
      if (error.error && typeof error.error === 'object' && error.error.Message) {
        this.message += `<br>Details: ${error.error.Message}`;
      } else if (error.status) {
        this.message += `<br>Error: ${error.status} - ${error.statusText}`;
      } else {
        this.message += '<br>No server response, possible connection issue.';
      }
    }
  );
}
}