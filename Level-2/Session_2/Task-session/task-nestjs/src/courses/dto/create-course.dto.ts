import { IsNotEmpty, IsString, IsNumber } from 'class-validator';

export class CreateCourseDto {
    @IsNotEmpty()
    @IsNumber()
    id: number;

    @IsNotEmpty()
    @IsString()
    title: string;

    @IsNotEmpty()
    @IsString()
    description: string;
    
    @IsNotEmpty()
    @IsString()
    instructor: string;
    
    @IsNotEmpty()
    @IsString()
    category: string;
    
    @IsNumber()
    duration: number;
}
