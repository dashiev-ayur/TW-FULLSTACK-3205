import { Job, JOB_REPOSITORY } from "@domain/job/job.entity";
import { IQueryHandler, QueryHandler } from "@nestjs/cqrs";
import { GetJobsQuery } from "./get-jobs.query";
import { Inject } from "@nestjs/common";
import type { IJobRepository } from "@domain/job/job.interface";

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