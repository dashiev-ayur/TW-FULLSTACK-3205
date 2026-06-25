import { Injectable } from '@nestjs/common';
import { v4 } from 'uuid';
import type { IUuidGenerator } from '@domain/interfaces/uuid.interface';

@Injectable()
export class UuidService implements IUuidGenerator {
    generate(): string {
        return v4();
    }
}