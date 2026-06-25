import { IJobInfo } from "@domain/job/job.interface";
import { IsArray, IsString, IsNotEmpty } from "class-validator";

export class AddJobDto {
    @IsArray()
    @IsString({ each: true })
    @IsNotEmpty({ each: true })
    urls: string[];
}

export class AddJobResponseDto {
    jobInfo: IJobInfo;
}
