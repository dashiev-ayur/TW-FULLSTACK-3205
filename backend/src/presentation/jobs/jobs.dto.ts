import { JobItemStatus, JobStatus } from "@domain/enum/job.enums";
import { IsArray, IsString, IsNotEmpty } from "class-validator";

export class AddJobDto {
    @IsArray()
    @IsString({ each: true })
    @IsNotEmpty({ each: true })
    urls: string[];
}

export class AddJobResponseDto {
    id: string;
}

export class JobsItemResponseDto {
    id: string;
    status: JobStatus;
    createdAt: Date;
    count: number;
    completed: number;
    failed: number;
    list: JobItemResponseDto[];
}

export class JobResponseDto extends JobsItemResponseDto {}

export class JobItemResponseDto {
    url: string;
    status: JobItemStatus;
    
    httpStatusCode?: number | null;
    message?: string | null;

    startedAt?: Date | null;
    endedAt?: Date | null;
    duration?: number | null;
}

export class CancelJobResponseDto {
    message: string;
}