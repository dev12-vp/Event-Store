import { EventStoreDBClient, FORWARDS, jsonEvent, START } from '@eventstore/db-client';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { start } from 'repl';

@Injectable()
export class EventStoreService implements OnModuleInit {
    private client: EventStoreDBClient;

    async onModuleInit() {
        this.client = EventStoreDBClient.connectionString(
            'esdb://localhost:2113?tls=false',
        );
        console.log('✅ Connected to EventStoreDB');
    }

    async appendEvent(stream: string, eventType: any, data: any) {
        const event = jsonEvent({ type: eventType, data });
        await this.client.appendToStream(stream, [event]);
        console.log(`✅ Event appended to stream ${eventType}`, data);
    }

    async readEvents(stream: string) {
        const events = this.client.readStream(stream, { fromRevision: START, direction: FORWARDS });
        const result: any[] = [];
        for await (const event of events) {
            console.log(`📜 Event read from stream ${stream}:`, event);
            result.push(event.event?.data);
        }
        return result;
    }

}


