import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { UserService } from 'src/user/user.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as argon2 from 'argon2';
import { MailerService } from '@nestjs-modules/mailer';


@Injectable()
export class AuthService {
  constructor(
    private userservice: UserService,
    private jwtService: JwtService,
    private configService: ConfigService,
    private mailservice: MailerService,

  ){}
  async signIn (data: CreateAuthDto){
    const user = await this.userservice.findbyemail(data.email);
    if (!user) throw new BadRequestException('user does not exist')
    const passwordMatches = await argon2.verify(user.password, data.password);
    if (!passwordMatches)
      throw new BadRequestException('Password is incorrect');
    const tokens = await this.getTokens(user._id, user.email);
    await this.updateRefreshToken(user._id, tokens.refreshToken);
    return {tokens, user}; 
  }
  	async logout(userId: string) {
    return this.userservice.update(userId, { refreshToken: undefined });
  }
  hashData(data: string) {
    return argon2.hash(data);
  }
  async updateRefreshToken(userId: any, refreshToken: string) {
    const hashedRefreshToken = await this.hashData(refreshToken);
    await this.userservice.update(userId, {
      refreshToken: hashedRefreshToken,
    });
  }
  async getTokens(userId: any, email: string) {
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(
        {
          sub: userId,
          email,
        },
        {
          secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
          expiresIn: '15m',
        },
      ),
      this.jwtService.signAsync(
        {
          sub: userId,
          email,
        },
        {
          secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
          expiresIn: '7d',
        },
      ),
    ]);

    return {
      accessToken,
      refreshToken,
    };
  }
  async refreshTokens(userId: string, refreshToken: string){
    const user= await this.userservice.findbyID(userId)
    if(!user || !user.refreshToken)
      throw new ForbiddenException('access Denied');
    const refreshTokenMatches= await argon2.verify(
      user.refreshToken,
      refreshToken

    );
    if (!refreshTokenMatches) throw new ForbiddenException('access Denied');
    const tokens= await this.getTokens(user.id, user.email);
    await this.updateRefreshToken(user.id , tokens.refreshToken);
    return tokens;
  }
async ForgetLogin(email:string)
  {
    try {
      const user=await this.userservice.findbyemail(email)
      if(!user)
      {
        throw new NotFoundException('error')
      }
      const newToken=await this.jwtService.sign({id:user._id},{
        secret:this.configService.get<string>('JWT_ACCESS_SECRET'),
        expiresIn:'5m'
      })
      await this.userservice.UpdateToken(user._id,newToken)
      const option={
        to:user.email,
        Subject:'forget password',
        template:'./forget-password',
        context:{
          token:newToken
        },
        html:`<h1>updater ur password </h1> <a href=http://localhost:3001/auth/reset/${newToken}>Click here</a>`
      }
      await this.mailservice.sendMail(option)
      return {success:true,
        message:"you can change your password",
        "data":user
      }
    } catch (error) {
      return error
    }
  }
 async Reset(newToken: string, newPassword: string) {
  try {
    const verificationCode = await this.jwtService.verify(newToken, {
      secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
    });

    if (!verificationCode || !verificationCode.id) {
      throw new NotFoundException("Invalid or missing token data.");
    }

    const user = await this.userservice.findbyID(verificationCode.id);

    if (!user) {
      throw new NotFoundException("User not found.");
    }

    user.password = newPassword;
    user.refreshToken = "";
    await user.save();

    return {
      success: true,
      message: "Your password has been updated successfully",
      data: user,
    };

  } catch (err) {
    console.error(err);
    throw new BadRequestException("Failed to reset password.");
  }
}








}
