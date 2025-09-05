import { Controller, Post, Body, Get } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UserService } from './user.service';

@Controller('users')
export class UserController {
    constructor(private readonly usersService: UserService) { }

    @Post()
    async createUser(@Body() dto: CreateUserDto) {
        return this.usersService.createUser(dto);
    }

    @Get('replay')
    async replay() {
        return this.usersService.replayUserState();
    }

    // @Get('replay-all')
    // async replayAll() {
    //     return this.usersService.replayAllUsers();
    // }
}
