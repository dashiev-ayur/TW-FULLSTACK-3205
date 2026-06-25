import { IQueryHandler, QueryHandler } from "@nestjs/cqrs";
import { Inject } from "@nestjs/common";

import { GetJobsQuery } from "./get-jobs.query";

import { Job } from "@domain/job/job.entity";
import { JOB_REPOSITORY } from "@application/di-tokens";
import type { IJobRepository } from "@domain/interfaces/job-repository.interface";

@QueryHandler(GetJobsQuery)
export class GetJobsHandler implements IQueryHandler<GetJobsQuery> {
    constructor(
        @Inject(JOB_REPOSITORY)
        private readonly jobRepository: IJobRepository,
    ) { }

    async execute(query: GetJobsQuery): Promise<Job[]> {
        return await this.jobRepository.getJobs();
    }
}