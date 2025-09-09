import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

type JwtPayload = {
  sub: string;
  username: string;
};

@Injectable()
export class AccessTokenStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor() {
    const JWTACEESSECRET =process.env.JWT_ACCESS_SECRET
    if (!JWTACEESSECRET){
        throw new Error('jwt_Acess_Secret is not deined in environment variables')
    }
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: JWTACEESSECRET,
    });
  }

  validate(payload: JwtPayload) {
    return payload;
  }
}