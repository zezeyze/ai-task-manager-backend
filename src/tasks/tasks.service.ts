import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TasksService {
  create(dto: CreateTaskDto): { id: number; title: string } {
    return {
      id: Date.now(),
      title: dto.title,
    };
  }

  getTasks(): { id: number; title: string }[] {
    return [
      { id: 1, title: 'L' },
      { id: 2, title: 'I' },
    ];
  }
}
