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
    list: JobItemResponseDto[];
}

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