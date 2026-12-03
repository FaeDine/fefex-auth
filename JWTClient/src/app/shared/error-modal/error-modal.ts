import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-error-modal',
  standalone: false,
  templateUrl: './error-modal.html',
  styleUrl: './error-modal.css',
})
export class ErrorModal {
  @Input() errors: string[] = [];
  @Input() show: boolean = false;
  @Output() closed = new EventEmitter<void>();

  close() {
    this.show = false;
    this.errors = [];
    // tell the parent, so its own showError flag goes back to false too
    this.closed.emit();
  }
}
