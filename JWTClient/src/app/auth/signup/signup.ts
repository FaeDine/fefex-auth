import { Component, OnDestroy } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-signup',
  standalone: false,
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup implements OnDestroy {
  username: string = '';
  password: string = '';
  signingUp: boolean = false;
  successMessage: string = '';

  private destroy$ = new Subject<void>();

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  public onFormSubmit(form: NgForm) {
    if (form.invalid) {
      return;
    }

    this.signingUp = true;
    this.successMessage = '';

    // signup-code-goes-here
  }
}
