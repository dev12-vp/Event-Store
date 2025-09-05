import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { EventStoreModule } from 'src/event-store/eventstore.module';

@Module({
  imports: [EventStoreModule],
  providers: [UserService],
  controllers: [UserController]
})
export class UserModule { }
