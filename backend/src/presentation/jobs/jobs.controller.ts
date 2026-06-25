import { Body, Controller, Get, Post } from "@nestjs/common";
import { CommandBus, QueryBus } from "@nestjs/cqrs";
import { AddJobDto, AddJobResponseDto, JobsItemResponseDto } from "./jobs.dto";
import { AddJobCommand } from "@application/job/commands/add-job.command";
import { GetJobsQuery } from "@application/job/queries/get-jobs.query";
import { Param } from "@nestjs/common";
import { Job } from "@domain/job/job.entity";
import { GetJobQuery } from "@application/job/queries/get-job.query";
import { IJobInfo } from "@domain/interfaces/job-repository.interface";
import { JobsService } from "./jobs.service";

@Controller('jobs')
export class JobsController {
    constructor(
        private readonly queryBus: QueryBus,
        private readonly jobsService: JobsService,
    ) { }

    @Post()
    async addJob(@Body() body: AddJobDto): Promise<AddJobResponseDto> {
        return await this.jobsService.addJob(body.urls);
    }

    @Get()
    async getJobs(): Promise<JobsItemResponseDto[]> {
        return await this.jobsService.getJobs();
    }

    @Get(':jobId')
    async getJob(@Param('jobId') jobId: string): Promise<IJobInfo | null> {
        return await this.queryBus.execute(new GetJobQuery(jobId));
    }

}