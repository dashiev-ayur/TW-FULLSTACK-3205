import { Body, Controller, Delete, Get, Post } from "@nestjs/common";
import { AddJobDto, AddJobResponseDto, CancelJobResponseDto, JobItemResponseDto, JobsItemResponseDto } from "./jobs.dto";
import { Param } from "@nestjs/common";
import { JobsService } from "./jobs.service";

@Controller('jobs')
export class JobsController {
    constructor(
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
    async getJob(@Param('jobId') jobId: string): Promise<JobItemResponseDto[]> {
        return await this.jobsService.getJob(jobId);
    }

    @Delete(':jobId')
    async cancelJob(@Param('jobId') jobId: string): Promise<CancelJobResponseDto> {
        return await this.jobsService.cancelJob(jobId);
    }
}