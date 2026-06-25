import { Inject } from "@nestjs/common";
import { IQueryHandler, QueryHandler } from "@nestjs/cqrs";

import { GetJobQuery } from "./get-job.query";

import { JOB_REPOSITORY } from "@application/di-tokens";
import type { IJobRepository } from "@domain/interfaces/job-repository.interface";
import { Job } from "@domain/job/job.entity";

@QueryHandler(GetJobQuery)
export class GetJobHandler implements IQueryHandler<GetJobQuery> {
    constructor(
        @Inject(JOB_REPOSITORY)
        private readonly jobRepository: IJobRepository,
    ) { }

    async execute(query: GetJobQuery): Promise<Job | null> {
        return await this.jobRepository.getJobById(query.jobId);
    }
}