import { Job, JOB_REPOSITORY } from "@domain/job/job.entity";
import { IQueryHandler, QueryHandler } from "@nestjs/cqrs";
import { GetJobsQuery } from "./get-jobs.query";
import { Inject } from "@nestjs/common";
import type { IJobRepository } from "@domain/job/job.interface";
import { GetJobQuery } from "./get-job.query";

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