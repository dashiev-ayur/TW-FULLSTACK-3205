import type { IJobRepository } from "@domain/interfaces/job-repository.interface";
import type { Job } from "@domain/job/job.entity";

export class JobInMemoryRepository implements IJobRepository {
    private jobs: Job[] = [];

    async addJob(job: Job): Promise<Job> {
        this.jobs.push(job);
        return job;
    }

    async getJobs(): Promise<Job[]> {
        return this.jobs;
    }

    async getJobById(jobId: string): Promise<Job | null> {
        const job = this.jobs.find((job) => job.jobId === jobId) || null;
        if (!job) return null;
        return job;
    }

    async updateJob(job: Job): Promise<void> {
        this.jobs = this.jobs.map((j) => j.jobId === job.jobId ? job : j);
    }

    async deleteJob(jobId: string): Promise<void> {
        this.jobs = this.jobs.filter((job) => job.jobId !== jobId);
    }
}