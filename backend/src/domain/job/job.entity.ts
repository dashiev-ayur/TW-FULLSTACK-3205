import { JobItemStatus } from "../enum/job-item-status.enum";
import { IJobInfo, IJobItemInfo } from "../interfaces/job-repository.interface";

export class Job {
  public readonly jobId: string;
  private readonly jobList: JobListItem[];

  constructor(jobId: string, urls: string[]) {
    this.jobId = jobId;
    this.jobList = urls.map((url) => new JobListItem(url));
  }

  getJobInfo(): IJobInfo {
    return {
      jobId: this.jobId,
      jobList: this.jobList.map((item) => item.getJobItemInfo()),
    };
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

  processStart(): void {
    this.status = JobItemStatus.IN_PROGRESS;
    this.rqStartedAt = new Date();
  }

  processEnd(httpStatusCode: number | null): void {
    this.status = JobItemStatus.COMPLETED;
    this.httpStatusCode = httpStatusCode;
    this.rqFinishedAt = new Date();
    if (!this.rqStartedAt)
      throw new Error('Process end error: start time is not set');
    this.rqDuration = this.rqFinishedAt.getTime() - this.rqStartedAt.getTime();
  }

  processError(error: string): void {
    this.status = JobItemStatus.FAILED;
    this.httpStatusCode = null;
    this.message = error;
    this.rqFinishedAt = new Date();
    if (!this.rqStartedAt)
      throw new Error('Process error: start time is not set');
    this.rqDuration = this.rqFinishedAt.getTime() - this.rqStartedAt.getTime();
  }
}