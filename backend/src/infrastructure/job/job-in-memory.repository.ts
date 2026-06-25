import type { IJobInfo, IJobRepository } from "@domain/interfaces/job-repository.interface";
import type { Job } from "@domain/job/job.entity";

export class JobInMemoryRepository implements IJobRepository {
    private jobs: Job[] = [];

    async addJob(job: Job): Promise<IJobInfo> {
        this.jobs.push(job);
        return job.getJobInfo();
    }

    async getJobs(): Promise<Job[]> {
        return this.jobs;
    }

    async getJobById(jobId: string): Promise<IJobInfo | null> {
        const job = this.jobs.find((job) => job.jobId === jobId) || null;
        if (!job) return null;
        return job.getJobInfo();
    }

    async deleteJob(jobId: string): Promise<void> {
        this.jobs = this.jobs.filter((job) => job.jobId !== jobId);
    }
}