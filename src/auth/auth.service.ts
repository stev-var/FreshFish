import { Injectable } from '@nestjs/common';
import { RegistrationDto } from './dtos/registration.dto';
import { UserEntity } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly UserModel: Repository<UserEntity>,
  ) {}

  async registerAccount(registrationDto: RegistrationDto) {
    //check the user is exist in the platform
    const user = await this.UserModel.findOne({
      where: [
        { email: registrationDto.email },
        { phoneNumber: registrationDto.phoneNumber },
      ],
    });

    if (user) {
      throw new Error('User already exist');
    }

    //check the password and confirm password is match
    if (registrationDto.password !== registrationDto.confirmPassword) {
      throw new Error('Password and confirm password not match');
    }

    //password encrypt
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(
      registrationDto.password,
      saltRounds,
    );

    //create a new user
    const newUser = this.UserModel.create({
      ...registrationDto,
      password: hashedPassword,
    });
    await this.UserModel.save(newUser);
    return newUser;
  }
}
