import { Body, Controller, Get, Post } from "@nestjs/common";
import { CommandBus, QueryBus } from "@nestjs/cqrs";
import { AddJobDto, AddJobResponseDto } from "./dto/add-job.dto";
import { AddJobCommand } from "@application/job/commands/add-job.command";
import { GetJobsQuery } from "@application/job/queries/get-jobs.query";
import { Param } from "@nestjs/common";
import { Job } from "@domain/job/job.entity";
import { GetJobQuery } from "@application/job/queries/get-job.query";
import { IJobInfo } from "@domain/interfaces/job-repository.interface";

@Controller('jobs')
export class JobsController {
    constructor(
        private readonly commandBus: CommandBus,
        private readonly queryBus: QueryBus,
    ) { }

    @Post()
    async addJob(@Body() body: AddJobDto): Promise<AddJobResponseDto> {
        const jobInfo = await this.commandBus.execute(new AddJobCommand(body.urls));
        return { jobInfo };
    }

    @Get()
    async getJobs(): Promise<Job[]> {
        return await this.queryBus.execute(new GetJobsQuery());
    }

    @Get(':jobId')
    async getJob(@Param('jobId') jobId: string): Promise<IJobInfo | null> {
        return await this.queryBus.execute(new GetJobQuery(jobId));
    }

}