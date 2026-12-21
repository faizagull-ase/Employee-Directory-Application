import { Component } from '@angular/core';
import { JsonPipe, NgFor, NgIf } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule, NgIf, NgFor, JsonPipe],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {
  contactMethods = ['Email', 'Phone'];
  submitted: unknown = null;

  onSubmit(f: NgForm) {
    this.submitted = f.value;
  }

  fillAll(f: NgForm) {
    f.setValue({
      name: 'Sample Person',
      email: 'sample@example.com',
      method: 'Email',
      subscribe: true,
      address: { street: '12 Main Street', city: 'Sampletown', zip: '54000' },
    });
  }

  fillSome(f: NgForm) {
    f.form.patchValue({ name: 'Sample Person', address: { city: 'Sampletown' } });
  }

  reset(f: NgForm) {
    f.reset();
    this.submitted = null;
  }
}
