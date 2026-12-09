import { Injectable } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

type Course = {
  id: number;
  title: string;
  description: string;
  instructor: string;
  category: string;
  duration: number;
};


@Injectable()
export class CoursesService {

  private courses: Course[] = [
    { id: 1, title: "Backend", description: "Learn backend development", instructor: "Wafaa", category: "Programming", duration: 10 },
    { id: 2, title: "Frontend", description: "Learn frontend development", instructor: "Hesham", category: "Programming", duration: 15 },
  ];

  create(createCourse: CreateCourseDto) {
    const newCourse: Course = {
      id: this.courses.length + 1,
      title: createCourse.title,
      description: createCourse.description,
      instructor: createCourse.instructor,
      category: createCourse.category,
      duration: createCourse.duration,
    };

    this.courses.push(newCourse);
    return newCourse;
  }

  getCourseById(id: string) {
    const courseID = this.courses.find(course => course.id === Number(id));
    if (!courseID) 
      throw new Error("Course not found");

    return courseID;
  }

  getCourseByTitle(title: string) {

    const courseTitle = this.courses.find(course => course.title === title);
    if (!courseTitle) 
      throw new Error("Course not found");
    
    return courseTitle;
  }

  update(id: string, updateCourseDto: UpdateCourseDto) {
    const courseID = this.courses.find(course => course.id === Number(id));
    if (!courseID   ) 
      throw new Error("Course not found");

    Object.assign(courseID, updateCourseDto);
    return courseID;
  }

}

