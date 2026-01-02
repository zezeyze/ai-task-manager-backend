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
      { id: 1, title: 'Learn Node.js' },
      { id: 2, title: 'Build AI Project' },
    ];
  }
}
