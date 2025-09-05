export class UserCreatedEvent {
    constructor(
        public readonly userId: string,
        public readonly email: string,
        public readonly name: string,
        public readonly workEmail: string,
        public readonly password: string,
    ) { }
}