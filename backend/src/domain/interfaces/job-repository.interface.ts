import { JobItemStatus, JobStatus } from "@domain/enum/job.enums";
import { Job } from "../job/job.entity";

export interface IJobRepository {
    addJob(job: Job): Promise<Job>;
    updateJob(job: Job): Promise<void>;
    deleteJob(id: string): Promise<void>;
    getJobs(): Promise<Job[]>;
    getJobById(id: string): Promise<Job | null>;
}

export interface IJobInfo {
    jobId: string;
    jobList: IJobItemInfo[];
    status: JobStatus;
    createdAt: Date;
}

export interface IJobItemInfo {
    url: string;
    createdAt: Date;
    status: JobItemStatus;
    httpStatusCode: number | null;
    message: string | null;
    rqStartedAt: Date | null;
    rqFinishedAt: Date | null;
    rqDuration: number | null;
}