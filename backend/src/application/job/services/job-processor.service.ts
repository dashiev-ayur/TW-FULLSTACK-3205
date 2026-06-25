import { Inject, Injectable } from '@nestjs/common';
import pLimit from 'p-limit';

import { JOB_REPOSITORY, URL_CHECKER } from '@domain/tokens';
import { JobListItem } from '@domain/job/job.entity';
import type { IJobRepository, IUrlChecker } from '@domain/job/job.interface';
import { JobItemStatus } from '@domain/shared/job-status';

const CONCURRENCY_PER_JOB = 5;
const MAX_DELAY_MS = 10_000;

@Injectable()
export class JobProcessorService {
    constructor(
        @Inject(JOB_REPOSITORY)
        private readonly jobRepository: IJobRepository,
        @Inject(URL_CHECKER)
        private readonly urlChecker: IUrlChecker,
    ) { }

    async processJob(jobId: string): Promise<void> {
        const job = await this.jobRepository.getJobById(jobId);
        if (!job) {
            console.warn(`Job not found: ${jobId}`);
            return;
        }
        const limit = pLimit(CONCURRENCY_PER_JOB);
        await Promise.all(
            job.jobList.map((item) => limit(() => this.processItem(item))),
        );
    }

    private async processItem(item: JobListItem): Promise<void> {
        console.log('Start processing item:', item.url);

        item.status = JobItemStatus.IN_PROGRESS;
        const startedAt = new Date();
        const result = await this.urlChecker.check(item.url);
        
        // задержка перед сохранением 0–10 сек
        await this.sleep(Math.random() * MAX_DELAY_MS);
        
        item.rqStartedAt = startedAt;
        item.rqFinishedAt = new Date();
        item.rqDuration = item.rqFinishedAt.getTime() - startedAt.getTime();

        if (result.errorMessage === null) {
            item.status = JobItemStatus.COMPLETED;
            item.httpStatusCode = result.statusCode;
            item.message = null;
        } else {
            item.status = JobItemStatus.FAILED;
            item.httpStatusCode = null;
            item.message = result.errorMessage;
        }
        console.log('End processing item:', item.url);
    }

    private sleep(ms: number): Promise<void> {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
}