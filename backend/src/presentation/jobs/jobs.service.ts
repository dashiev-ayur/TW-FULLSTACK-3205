import { Injectable } from "@nestjs/common";
import { CommandBus, QueryBus } from "@nestjs/cqrs";
import { AddJobResponseDto, JobResponseDto, JobsItemResponseDto } from "./jobs.dto";

import { IJobInfo, IJobItemInfo } from "@domain/interfaces/job-repository.interface";

import { GetJobsQuery } from "@application/job/queries/get-jobs.query";
import { JobItemStatus } from "@domain/enum/job-item-status.enum";
import { AddJobCommand } from "@application/job/commands/add-job.command";
import { GetJobQuery } from "@application/job/queries/get-job.query";

@Injectable()
export class JobsService {
    constructor(
        private readonly commandBus: CommandBus,
        private readonly queryBus: QueryBus,
    ) { }

    async addJob(urls: string[]): Promise<AddJobResponseDto> {
        const jobInfo = await this.commandBus.execute(new AddJobCommand(urls));
        return {
            id: jobInfo?.jobId ?? '',
        };
    }

    async getJobs(): Promise<JobsItemResponseDto[]> {
        const jobs = await this.queryBus.execute(new GetJobsQuery());
        const list: JobsItemResponseDto[] = jobs.map((job) => {
            return {
                id: job.jobId,
                createdAt: job.createdAt,
                status: job.status,
                count: job.jobList.length,
                completed: job.jobList.filter((item) => item.status === JobItemStatus.COMPLETED).length,
                failed: job.jobList.filter((item) => item.status === JobItemStatus.FAILED).length,
            };
        });
        return list;
    }

    async getJob(jobId: string): Promise<JobResponseDto[]> {
        const jobInfo: IJobInfo = await this.queryBus.execute(new GetJobQuery(jobId));
        const list: JobResponseDto[] = jobInfo?.jobList.map((item:IJobItemInfo) => {
            return {
                id: item.url,
                url: item.url,
                status: item.status,
                httpStatusCode: item.httpStatusCode,
                message: item.message,
                startedAt: item.rqStartedAt,
                endedAt: item.rqFinishedAt,
                duration: item.rqDuration,
            };
        });
        return list
    }
}