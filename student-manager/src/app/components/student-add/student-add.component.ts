import { Component } from '@angular/core';
import { StudentService } from '../../services/student.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student-add',
  templateUrl: './student-add.component.html'
})
export class StudentAddComponent {

  student = {
    firstName: '',
    lastName: '',
    birthDate: ''
  };

  constructor(private service: StudentService, private router: Router) {}

  save() {
    this.service.create(this.student).subscribe({
      next: () => this.router.navigate(['/']),
      error: err => alert(err.error)
    });
  }

}
