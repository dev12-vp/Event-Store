
export class UserAggregate {
    constructor(public id: string, public name: string, public email: string, public workEmail: string, public password: string) { }

    static replay(events: any[]): UserAggregate | null {
        let user: UserAggregate | null = null;

        for (const event of events) {
            if (event.name && event.email && event.workEmail && event.password) {
                user = new UserAggregate(event.userId, event.name, event.email, event.workEmail, event.password);
            }
        }

        return user;
    }

    //if we want to replay all users from events
//     static replay(events: { type: string; data: any }[]): UserAggregate | null {
//     let user: UserAggregate | null = null;

//     for (const event of events) {
//       switch (event.type) {
//         case 'UserCreated':
//           user = new UserAggregate(
//             event.data.userId,
//             event.data.name,
//             event.data.email,
//             '',
//             event.data.password,
//           );
//           break;

//         case 'UserWorkEmailUpdated':
//           if (user) {
//             user.workEmail = event.data.workEmail;
//           }
//           break;

//         case 'UserPasswordChanged':
//           if (user) {
//             user.password = event.data.password;
//           }
//           break;
//       }
//     }

//     return user;
//   }
}
