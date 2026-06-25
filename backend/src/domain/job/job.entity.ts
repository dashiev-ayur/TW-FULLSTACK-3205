import { JobItemStatus } from "../shared/job-status";
import { v4 as uuidv4 } from 'uuid';
import { IJobInfo } from "./job.interface";

export const JOB_REPOSITORY = Symbol('JOB_REPOSITORY');

export class Job {
  public readonly jobId: string = uuidv4();
  public readonly jobList: JobListItem[];

  constructor(urls: string[]) {
    this.jobList = urls.map((url) => new JobListItem(url));
   }

  getJobInfo(): IJobInfo {
    return {
      jobId: this.jobId,
      jobList: this.jobList,
    };
  }
}

export class JobListItem {
  public readonly url: string;
  public status: JobItemStatus;
  public httpStatusCode: number | null;
  public message: string | null;
  public readonly createdAt: Date = new Date();
  public rqStartedAt: Date | null;
  public rqFinishedAt: Date | null;
  public rqDuration: number | null;

  constructor(url: string) {
    this.url = url;
    this.status = JobItemStatus.PENDING;
    this.httpStatusCode = null;
    this.message = null;
    this.rqStartedAt = null;
    this.rqFinishedAt = null;
    this.rqDuration = null;
  }
}