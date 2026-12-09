import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LessonsService } from './lessons.service';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { UpdateLessonDto } from './dto/update-lesson.dto';

@Controller('lessons')
export class LessonsController {
  constructor(private readonly lessonsService: LessonsService) {}

  @Post("courses/:courseId/lessons")
  create(@Param('courseId') courseId: string, @Body() createLessonDto: CreateLessonDto) {
    return this.lessonsService.createLessonByCourseId(courseId, createLessonDto);
  }

  @Get("/courses/:courseId/lessons")
  get(@Param('courseId') courseId: string) {
    return this.lessonsService.getLessonsByCourseId(courseId);
  }

  @Patch("/courses/:courseId/lessons/reorder")
  update(@Param('courseId') courseId: string, @Body() updateLessonDto: UpdateLessonDto) {
    return this.lessonsService.updateLesson(courseId, updateLessonDto);
  }

  @Delete("/lessons/:id")
  remove(@Param('courseId') courseId: string) {
    return this.lessonsService.removeLesson(courseId);
  }
}