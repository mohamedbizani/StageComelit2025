import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../service/user.service';
import { Router } from '@angular/router';
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-forget-password',
  templateUrl: './forget-password.component.html',
  styleUrls: ['./forget-password.component.css']
})
export class ForgetPasswordComponent {
  forgetPasswordForm: FormGroup;
  message = '';

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    public translateService: TranslateService
  ) {
    this.forgetPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  get email() { return this.forgetPasswordForm.get('email'); }

  sendResetRequest() {
    if (this.forgetPasswordForm.invalid) {
      this.message = '<div class="alert alert-warning" role="alert">Please enter a valid email!</div>';
      return;
    }

    const emailData = {
      email: this.forgetPasswordForm.value.email
    };

    this.userService.forgotPassword(emailData).subscribe(
      response => {
        this.message = '<div class="alert alert-success" role="alert">Reset instructions sent to your email!</div>';
        setTimeout(() => this.router.navigate(['/reset']), 3000); // Redirige après 3 secondes
      },
      error => {
        console.error('Forgot password error:', error);
        this.message = '<div class="alert alert-danger" role="alert">Failed to send reset instructions. Please try again.</div>';
      }
    );
  }
}