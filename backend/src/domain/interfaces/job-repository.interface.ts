import { Job, JobListItem } from "../job/job.entity";

export interface IJobRepository {
    addJob(job: Job): Promise<IJobInfo>;
    
    deleteJob(id: string): Promise<void>;
    getJobs(): Promise<Job[]>;
    getJobById(id: string): Promise<Job | null>;
}

export interface IJobInfo {
    jobId: string;
    jobList: JobListItem[];
}