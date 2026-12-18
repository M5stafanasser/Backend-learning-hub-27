import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards,ParseIntPipe } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { ApiKeyGuard } from '../guards/api.Key';




@UseGuards(ApiKeyGuard)
@Controller()
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) { }

  @Post("/courses")
  create(@Body() createCourseDto: CreateCourseDto) {
    return this.coursesService.create(createCourseDto);
  }

  @Get("/courses/:id")
  getCourseById(@Param('id',ParseIntPipe) id: string) {
    return this.coursesService.getCourseById(id);
  }


  @Patch("/courses/:id")
  update(@Param('id',ParseIntPipe) id: string, @Body() updateCourseDto: UpdateCourseDto) {
    return this.coursesService.update(id, updateCourseDto);
  }

  @Get('/courses')
  getCourseByTitle(@Query('title') title: string) {
    return this.coursesService.getCourseByTitle(title);
  }

}
