import { Injectable } from "@nestjs/common";
import { CommandBus, QueryBus } from "@nestjs/cqrs";
import { AddJobResponseDto, JobItemResponseDto, JobsItemResponseDto } from "./jobs.dto";

import { Job, JobListItem } from "@domain/job/job.entity";
import { IJobItemInfo } from "@domain/interfaces/job-repository.interface";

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
                count: job.jobList.length,
                completed: job.jobList.filter((item) => item.status === JobItemStatus.COMPLETED).length,
                failed: job.jobList.filter((item) => item.status === JobItemStatus.FAILED).length,
                list: job.jobList.map((item) => {
                    return {
                        url: item.url,
                        status: item.status,
                    };
                }),
            };
        });
        return list;
    }

    async getJob(jobId: string): Promise<JobItemResponseDto[]> {
        const job: Job = await this.queryBus.execute(new GetJobQuery(jobId));
        if(!job) return [];
        const list: JobItemResponseDto[] = job?.jobList.map((item: JobListItem) => {
            const jobItemInfo: IJobItemInfo = item.getJobItemInfo();
            return {
                url: jobItemInfo.url,
                status: jobItemInfo.status,
                httpStatusCode: jobItemInfo.httpStatusCode,
                message: jobItemInfo.message,
                startedAt: jobItemInfo.rqStartedAt,
                endedAt: jobItemInfo.rqFinishedAt,
                duration: jobItemInfo.rqDuration,
            };
        });
        return list
    }
}