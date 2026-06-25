import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CqrsModule } from '@nestjs/cqrs';

import { JOB_REPOSITORY } from '@domain/job/job.entity';
import { JobInMemoryRepository } from '@infrastructure/job/job-in-memory.repository';

import { AddJobHandler } from '@application/job/commands/add-job.handler';
import { GetJobsHandler } from '@application/job/queries/get-jobs.handler';
import { GetJobHandler } from '@application/job/queries/get-job.handler';
import { JobCreatedHandler } from '@application/job/events/job-created.handler';

import { JobsController } from '@presentation/jobs/jobs.controller';

@Module({
  imports: [CqrsModule],
  controllers: [AppController, JobsController],
  providers: [
    AppService,
    AddJobHandler,
    GetJobsHandler,
    GetJobHandler,
    JobCreatedHandler,
    {
      provide: JOB_REPOSITORY,
      useClass: JobInMemoryRepository,
    },
  ],
})
export class AppModule { }
