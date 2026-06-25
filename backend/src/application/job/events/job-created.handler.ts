import { IEventHandler, EventsHandler } from "@nestjs/cqrs";
import { JobCreatedEvent } from "./job-created.event";
import { JobProcessorService } from "../services/job-processor.service";

@EventsHandler(JobCreatedEvent)
export class JobCreatedHandler implements IEventHandler<JobCreatedEvent> {
    constructor(private readonly jobProcessorService: JobProcessorService) { }

    handle(event: JobCreatedEvent) {
        console.log('Event::JobCreated::', event.jobId);
        this.jobProcessorService.processJob(event.jobId);
    }
}