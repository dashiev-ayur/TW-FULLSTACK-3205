import { Injectable, NotFoundException } from "@nestjs/common";
import { CommandBus, QueryBus } from "@nestjs/cqrs";
import { AddJobResponseDto, CancelJobResponseDto, JobItemResponseDto, JobResponseDto, JobsItemResponseDto } from "./jobs.dto";

import { Job, JobListItem } from "@domain/job/job.entity";
import { IJobInfo, IJobItemInfo } from "@domain/interfaces/job-repository.interface";

import { GetJobsQuery } from "@application/job/queries/get-jobs.query";
import { JobItemStatus } from "@domain/enum/job.enums";
import { AddJobCommand } from "@application/job/commands/add-job.command";
import { CancelJobCommand } from "@application/job/commands/cancel-job.command";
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
                status: job.status,
                createdAt: job.createdAt,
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

    async getJob(jobId: string): Promise<JobResponseDto> {
        const job: Job = await this.queryBus.execute(new GetJobQuery(jobId));
        if (!job) throw new NotFoundException('Job not found');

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
        const jobInfo: IJobInfo = job.getJobInfo();
        return {
            id: jobInfo.jobId,
            status: jobInfo.status,
            createdAt: jobInfo.createdAt,
            count: job.jobList.length,
            completed: job.jobList.filter((item) => item.getJobItemInfo().status === JobItemStatus.COMPLETED).length,
            failed: job.jobList.filter((item) => item.getJobItemInfo().status === JobItemStatus.FAILED).length,
            list: list,
        }
    }

    async cancelJob(jobId: string): Promise<CancelJobResponseDto> {
        try {
            await this.commandBus.execute(new CancelJobCommand(jobId));
            return {
                message: 'Job cancelled',
            };
        } catch (error) {
            throw new NotFoundException(error.message);
        }
    }
}