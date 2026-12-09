import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LessonsModule } from './lessons/lessons.module';
import { CoursesModule } from './courses/courses.module';

@Module({
  imports: [LessonsModule, CoursesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
