import { Inject, Injectable } from '@nestjs/common';
import pLimit from 'p-limit';

import { JOB_REPOSITORY, URL_CHECKER } from '@application/di-tokens';
import { JobListItem } from '@domain/job/job.entity';
import type { IJobRepository } from '@domain/interfaces/job-repository.interface';
import type { IUrlChecker } from '@domain/interfaces/url-checker.interface';
import { JobStatus } from '@domain/enum/job.enums';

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
        job.processStart();
        
        const limit = pLimit(CONCURRENCY_PER_JOB);
        await Promise.all(
            job.jobList
                .filter((item) => !item.isCancelled())
                .map((item) => limit(() => this.processItem(item))),
        );
        job.processFinish();
    }

    private async processItem(item: JobListItem): Promise<void> {
        if (item.isCancelled()) return;

        item.processStart();
        const result = await this.urlChecker.check(item.url);

        // задержка перед сохранением 0–10 сек
        await this.sleep(Math.random() * MAX_DELAY_MS);
        if (item.isCancelled()) return;

        if (result.errorMessage === null) {
            item.processEnd(result.statusCode);
        } else {
            item.processError(result.errorMessage);
        }
    }

    private sleep(ms: number): Promise<void> {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
}