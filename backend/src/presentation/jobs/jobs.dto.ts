import { JobItemStatus } from "@domain/enum/job-item-status.enum";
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
    createdAt: Date;
    status: JobItemStatus;
    count: number;
    completed: number;
    failed: number;
}

export class JobResponseDto {
    id: string;
    url: string;
    status: JobItemStatus;
    httpStatusCode: number | null;
    message: string | null;

    startedAt: Date | null;
    endedAt: Date | null;
    duration: number | null;
}