import { Module } from '@nestjs/common';
import { EventStoreService } from './eventstore.service';

@Module({
  providers: [EventStoreService],
  exports: [EventStoreService]
})
export class EventStoreModule {}
