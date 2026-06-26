import { JobItemStatus, JobStatus } from "../enum/job.enums";
import { IJobInfo, IJobItemInfo } from "../interfaces/job-repository.interface";

export class Job {
  public readonly jobId: string;
  public readonly jobList: JobListItem[];
  private status: JobStatus;
  private createdAt: Date = new Date();

  constructor(jobId: string, urls: string[]) {
    this.jobId = jobId;
    this.jobList = urls.map((url) => new JobListItem(url));
    this.status = JobStatus.CREATED;
  }

  getJobInfo(): IJobInfo {
    return {
      jobId: this.jobId,
      jobList: this.jobList.map((item) => item.getJobItemInfo()),
      status: this.status,
      createdAt: this.createdAt,
    };
  }

  cancel(): void {
    this.jobList.forEach((item) => {
      if (item.canCancelled()) item.cancel();
    });
    this.status = JobStatus.CANCELLED;
  }

  processStart(): void {
    this.status = JobStatus.PROCESSING;
  }

  processFinish(): void {
    this.status = JobStatus.COMPLETED;
  }
}

export class JobListItem {
  public readonly url: string;
  private readonly createdAt: Date = new Date();
  private status: JobItemStatus;
  private httpStatusCode: number | null;
  private message: string | null;
  private rqStartedAt: Date | null;
  private rqFinishedAt: Date | null;
  private rqDuration: number | null;

  constructor(url: string) {
    this.url = url;
    this.status = JobItemStatus.PENDING;
    this.httpStatusCode = null;
    this.message = null;
    this.rqStartedAt = null;
    this.rqFinishedAt = null;
    this.rqDuration = null;
  }

  getJobItemInfo(): IJobItemInfo {
    return {
      url: this.url,
      createdAt: this.createdAt,
      status: this.status,
      httpStatusCode: this.httpStatusCode,
      message: this.message,
      rqStartedAt: this.rqStartedAt,
      rqFinishedAt: this.rqFinishedAt,
      rqDuration: this.rqDuration,
    };
  }

  isCancelled(): boolean {
    return this.status === JobItemStatus.CANCELLED;
  }

  canCancelled(): boolean {
    return this.status === JobItemStatus.PENDING || this.status === JobItemStatus.IN_PROGRESS;
  }

  processStart(): void {
    this.status = JobItemStatus.IN_PROGRESS;
    this.rqStartedAt = new Date();
  }

  processEnd(httpStatusCode: number | null): void {
    if (this.status === JobItemStatus.CANCELLED) return;
    
    this.status = JobItemStatus.COMPLETED;
    this.httpStatusCode = httpStatusCode;
    this.rqFinishedAt = new Date();
    if (!this.rqStartedAt)
      throw new Error('Process end error: start time is not set');
    this.rqDuration = this.rqFinishedAt.getTime() - this.rqStartedAt.getTime();
  }

  processError(error: string): void {
    if (this.status === JobItemStatus.CANCELLED) return;

    this.status = JobItemStatus.FAILED;
    this.httpStatusCode = null;
    this.message = error;

    if (this.rqStartedAt) {
      this.rqFinishedAt = new Date();
      this.rqDuration = this.rqFinishedAt.getTime() - this.rqStartedAt.getTime();
    }
  }

  cancel(): void {
    this.status = JobItemStatus.CANCELLED;
    this.httpStatusCode = null;
    this.message = 'Job cancelled';
    this.rqFinishedAt = new Date();
    if (this.rqStartedAt) {
      this.rqFinishedAt = new Date();
      this.rqDuration = this.rqFinishedAt.getTime() - this.rqStartedAt.getTime();
    }
  }
}