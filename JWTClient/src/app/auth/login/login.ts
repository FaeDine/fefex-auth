import { Component, OnDestroy } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnDestroy {
  username: string = '';
  password: string = '';
  loggingIn: boolean = false;

  private destroy$ = new Subject<void>();

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  public onFormSubmit(form: NgForm) {
    if (form.invalid) {
      return;
    }

    this.loggingIn = true;

    // auth-code-goes-here
  }
}
