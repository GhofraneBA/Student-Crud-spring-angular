import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-edit',
  templateUrl: './student-edit.component.html'
})
export class StudentEditComponent implements OnInit {

  id!: number;

  student = {
    firstName: '',
    lastName: '',
    birthDate: ''
  };

  constructor(
    private route: ActivatedRoute,
    private service: StudentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];

    this.service.getById(this.id).subscribe(s => {
      this.student = s;
    });
  }

  update() {
    this.service.update(this.id, this.student).subscribe({
      next: () => this.router.navigate(['/']),
      error: err => alert(err.error)
    });
  }
}
