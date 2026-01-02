import { Controller, Post, Body, Get } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  getAll() {
    return this.tasksService.getTasks();
  }

  @Post()
  create(@Body() dto: CreateTaskDto): { id: number; title: string } {
    return this.tasksService.create(dto);
  }
}
