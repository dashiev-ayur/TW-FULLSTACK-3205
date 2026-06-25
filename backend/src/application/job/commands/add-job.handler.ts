import { CommandHandler, EventBus, ICommandHandler } from "@nestjs/cqrs";
import { Inject } from "@nestjs/common";

import { AddJobCommand } from "./add-job.command";
import { JobCreatedEvent } from "../events/job-created.event";

import { JOB_REPOSITORY, UUID_GENERATOR } from "@application/di-tokens";
import { Job } from "@domain/job/job.entity";
import type { IJobInfo, IJobRepository } from "@domain/interfaces/job-repository.interface";
import type { IUuidGenerator } from "@domain/interfaces/uuid.interface";

@CommandHandler(AddJobCommand)
export class AddJobHandler implements ICommandHandler<AddJobCommand> {
    constructor(
        @Inject(JOB_REPOSITORY)
        private readonly jobRepository: IJobRepository,
        @Inject(UUID_GENERATOR)
        private readonly uuidGenerator: IUuidGenerator,
        private readonly eventBus: EventBus,
      ) {}
    
    async execute(command: AddJobCommand): Promise<IJobInfo> {
        // console.log(command);
        const { urls } = command;
        const newJob = new Job(this.uuidGenerator.generate(), urls);
        const jobInfo = await this.jobRepository.addJob(newJob);
        this.eventBus.publish(new JobCreatedEvent(jobInfo.jobId));
        return jobInfo;
    }
}