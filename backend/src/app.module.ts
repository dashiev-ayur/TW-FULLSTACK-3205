import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { JOB_REPOSITORY, URL_CHECKER, UUID_GENERATOR } from '@application/di-tokens';

import { AddJobHandler } from '@application/job/commands/add-job.handler';
import { GetJobsHandler } from '@application/job/queries/get-jobs.handler';
import { GetJobHandler } from '@application/job/queries/get-job.handler';
import { JobCreatedHandler } from '@application/job/events/job-created.handler';
import { JobProcessorService } from '@application/job/services/job-processor.service';

import { JobInMemoryRepository } from '@infrastructure/job/job-in-memory.repository';
import { UrlCheckService } from '@infrastructure/http/url-check.service';
import { UuidService } from '@infrastructure/uuid/uuid.service';

import { JobsController } from '@presentation/jobs/jobs.controller';
import { JobsService } from '@presentation/jobs/jobs.service';
import { CancelJobHandler } from '@application/job/commands/cancel-job.handler';

@Module({
  imports: [CqrsModule],
  controllers: [AppController, JobsController],
  providers: [
    AppService,
    JobsService,

    AddJobHandler,
    CancelJobHandler,

    GetJobsHandler,
    GetJobHandler,
    JobCreatedHandler,
    JobProcessorService,

    UrlCheckService,
    UuidService,
    {
      provide: UUID_GENERATOR,
      useClass: UuidService,
    },  
    {
      provide: JOB_REPOSITORY,
      useClass: JobInMemoryRepository,
    },
    {
      provide: URL_CHECKER,
      useClass: UrlCheckService,
    },
  ],
})
export class AppModule { }
