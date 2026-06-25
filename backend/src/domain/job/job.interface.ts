import { Job, JobListItem } from "./job.entity";

export interface IJobRepository {
    addJob(job: Job): Promise<IJobInfo>;
    
    deleteJob(id: string): Promise<void>;
    getJobs(): Promise<Job[]>;
    getJobById(id: string): Promise<Job | null>;
}

export interface IUrlChecker {
    check(url: string): Promise<IUrlCheckerResult>;
}

export interface IUrlCheckerResult {
    url: string;
    statusCode: number | null;
    errorMessage: string | null;
}

export interface IJobInfo {
    jobId: string;
    jobList: JobListItem[];
}