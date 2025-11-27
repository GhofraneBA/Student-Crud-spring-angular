import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../services/student.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html'
})
export class StudentListComponent implements OnInit {

  students: any[] = [];

  constructor(
    private service: StudentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents() {
    this.service.getAll().subscribe(data => {
      this.students = data;
    });
  }

  deleteStudent(id: number) {
    if (confirm('Are you sure you want to delete this student?')) {
      this.service.delete(id).subscribe(() => {
        this.loadStudents();  // refresh list
      });
    }
  }

  editStudent(id: number) {
    this.router.navigate(['/edit', id]);
  }

}
