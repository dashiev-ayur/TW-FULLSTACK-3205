import { IEventHandler, EventsHandler } from "@nestjs/cqrs";
import { JobCreatedEvent } from "./job-created.event";

@EventsHandler(JobCreatedEvent)
export class JobCreatedHandler implements IEventHandler<JobCreatedEvent> {
    handle(event: JobCreatedEvent) {
        console.log('Job created:', event.jobId);
    }
}