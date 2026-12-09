import { Injectable ,NotFoundException} from '@nestjs/common';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { UpdateLessonDto } from './dto/update-lesson.dto';

export type Lesson = {
  id: number;
  title: string;
  content: string;
  order: number;
  courseId: number;
};

@Injectable()
export class LessonsService {

  private lessons: Lesson[] = [
    { id: 1, title: "Lesson 1", content: "Content of Lesson 1", order: 1, courseId: 1 },
    { id: 2, title: "Lesson 2", content: "Content of Lesson 2", order: 2, courseId: 1 },
  ]    

  createLessonByCourseId(courseId: string, addLesson: CreateLessonDto) {
      const newLesson: Lesson = {
        id: this.lessons.length + 1,
        title: addLesson.title,
        content: addLesson.content,
        order: addLesson.order,
        courseId: Number(courseId),
      };
      this.lessons.push(newLesson);
      return newLesson;
  }

  getLessonsByCourseId(id: string) {
    const courseLesson = this.lessons.filter(lesson => lesson.courseId === Number(id));

    if(!courseLesson)
     throw new NotFoundException("lesson not found");

    return courseLesson; 

  }

  updateLesson(id: string, updateLessonDto: UpdateLessonDto) {
    const lessonIndex = this.lessons.findIndex(lesson => lesson.id === Number(id));

    if (!lessonIndex) {
      throw new NotFoundException("Lesson not found");
    }

   Object.assign(lessonIndex, updateLessonDto);

    return lessonIndex;
  }

  removeLesson(id: string) {

    const lessonIndex = this.lessons.findIndex(lesson => lesson.id === Number(id));

    if (lessonIndex === -1) {
      throw new NotFoundException("Lesson not found");
    }

    return this.lessons.splice(lessonIndex, 1);
  }
}
