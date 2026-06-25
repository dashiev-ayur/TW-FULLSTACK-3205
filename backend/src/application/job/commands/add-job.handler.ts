import { CommandHandler, EventBus, ICommandHandler } from "@nestjs/cqrs";
import { Inject } from "@nestjs/common";

import { AddJobCommand } from "./add-job.command";
import { JobCreatedEvent } from "../events/job-created.event";

import { JOB_REPOSITORY } from "@domain/tokens";
import { Job } from "@domain/job/job.entity";
import type { IJobInfo, IJobRepository } from "@domain/job/job.interface";

@CommandHandler(AddJobCommand)
export class AddJobHandler implements ICommandHandler<AddJobCommand> {
    constructor(
        @Inject(JOB_REPOSITORY)
        private readonly jobRepository: IJobRepository,
        private readonly eventBus: EventBus,
      ) {}
    
    async execute(command: AddJobCommand): Promise<IJobInfo> {
        // console.log(command);
        const { urls } = command;
        const newJob = new Job(urls);
        const jobInfo = await this.jobRepository.addJob(newJob);
        this.eventBus.publish(new JobCreatedEvent(jobInfo.jobId));
        return jobInfo;
    }
}