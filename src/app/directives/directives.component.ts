import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';

interface Course {
  cid: number;
  cname: string;
  grade: string;
}

interface Student {
  uname: string;
  uage: number;
  uemail: string;
  courses: Course[];
}

@Component({
  selector: 'app-directives',
  imports: [NgFor, NgIf],
  templateUrl: './directives.component.html',
  styleUrl: './directives.component.css'
})
export class DirectivesComponent {

  student_data: Student[] = [
    {
      uname: "shuvadeep",
      uage: 29,
      uemail: "shuvadeep@gmail.com",
      courses: [
        { cid: 101, cname: "Mathematics", grade: "A" },
        { cid: 102, cname: "Physics", grade: "B+" }
      ]
    },
    {
      uname: "rita",
      uage: 27,
      uemail: "rita.saha@outlook.com",
      courses: [
        { cid: 103, cname: "Chemistry", grade: "A+" },
        { cid: 104, cname: "Biology", grade: "A" },
        { cid: 105, cname: "English", grade: "B" }
      ]
    },
    {
      uname: "marcus_dev",
      uage: 22,
      uemail: "marcus_dev@yahoo.com",
      courses: [
        { cid: 106, cname: "Computer Science", grade: "A+" },
        { cid: 107, cname: "Data Structures", grade: "A" }
      ]
    },
    {
      uname: "priya_nair",
      uage: 41,
      uemail: "priya.nair@hotmail.com",
      courses: [
        { cid: 108, cname: "History", grade: "B+" },
        { cid: 109, cname: "Geography", grade: "A" }
      ]
    },
    {
      uname: "tobias_k",
      uage: 27,
      uemail: "tobias.k@gmail.com",
      courses: [
        { cid: 110, cname: "Economics", grade: "B" },
        { cid: 111, cname: "Statistics", grade: "A+" },
        { cid: 112, cname: "Finance", grade: "A" }
      ]
    }
  ];

  trackByEmail(index: number, student: Student): string{
    return student.uemail;
  }

  trackByCid(index: number, course: Course): number {
    return course.cid;
  }


  show=true;

  checkLogged=false;

}
