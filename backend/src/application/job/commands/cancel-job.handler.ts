import { CommandHandler, ICommandHandler } from "@nestjs/cqrs";
import { CancelJobCommand } from "./cancel-job.command";
import { Inject } from "@nestjs/common";
import type { IJobRepository } from "@domain/interfaces/job-repository.interface";
import { JOB_REPOSITORY } from "@application/di-tokens";

@CommandHandler(CancelJobCommand)
export class CancelJobHandler implements ICommandHandler<CancelJobCommand> {
    constructor(
        @Inject(JOB_REPOSITORY)
        private readonly jobRepository: IJobRepository
    ) { }

    async execute(command: CancelJobCommand): Promise<void> {
        const job = await this.jobRepository.getJobById(command.jobId);
        if(!job) throw new Error('Job not found');
        job.cancel();
        await this.jobRepository.updateJob(job);
    }
}