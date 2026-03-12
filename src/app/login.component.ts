import { Component, ChangeDetectionStrategy, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators, FormControl, FormGroup } from '@angular/forms';
import type { LoginModel } from './login.model';
import { fieldDoesNotContainControl, fieldDoesNotContainField } from './shared/validators';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  @Output() submitted = new EventEmitter<LoginModel>();

  form!: FormGroup<{ username: FormControl<string>; password: FormControl<string> }>;

  // set when the user attempts to submit; used to show an alert when the form is invalid
  submitAttempted = false;

  constructor(private fb: NonNullableFormBuilder) {
    // initialize form using NonNullableFormBuilder
    this.form = this.fb.group(
      {
        username: this.fb.control('', { validators: [Validators.required, Validators.minLength(3)] }) as FormControl<string>,
        password: this.fb.control('') as FormControl<string>       
      },
      {
        validators: [
          // cross-field validator to ensure password does not contain username
          fieldDoesNotContainField('password', 'username', 'passwordContainsUsername'),
        ],
      }
    ) as FormGroup<{ username: FormControl<string>; password: FormControl<string> }>;
  }

  get username(): FormControl<string> {
    return this.form.controls.username;
  }

  get password(): FormControl<string> {
    return this.form.controls.password;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.submitAttempted = true;
      this.form.markAllAsTouched();
      return;
    }

    this.submitAttempted = false;
    const payload: LoginModel = { username: this.username.value, password: this.password.value };
    this.submitted.emit(payload);
    this.form.reset({ username: '', password: '' });
  }
}
