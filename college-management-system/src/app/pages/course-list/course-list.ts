import { courses } from './../../model/course-model';
import { courseType } from './../../types/course-types';
import { CommonModule, NgClass } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-course-list',
  imports: [CommonModule],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css',
})
export class CourseList {
  allcourses: courseType[] = courses
}

