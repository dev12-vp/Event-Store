import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UserCreatedEvent } from './events/user-created.event';
import { UserAggregate } from './user.aggregate';
import { EventStoreService } from 'src/event-store/eventstore.service';

@Injectable()
export class UserService {
    private stream = 'user-stream-event';

    constructor(private readonly eventStore: EventStoreService) { }

    async createUser(dto: CreateUserDto) {
        const id = Math.random().toString(36).substring(2, 9);
        const event = new UserCreatedEvent(id, dto.name, dto.email, dto.workEmail, dto.password);

        await this.eventStore.appendEvent(this.stream, 'UserCreated', event);

        return { message: 'User created', userId: id };
    }

    async replayUserState() {
        const events = await this.eventStore.readEvents(this.stream);
        const user = UserAggregate.replay(events);
        console.log('♻️ Replayed state:', user);
        return user;
    }

    // async replayAllUsers() {
    //     const events = await this.eventStore.readEvents(this.stream);
    //     console.log('events >>>', events);
    //     const users = UserAggregate.replayAll(events);
    //     console.log('♻️ Replayed all users:', users);
    //     return users;
    // }
}



