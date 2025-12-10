import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { Request } from "express"; // Import Request

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      // CHANGED: Check Cookie FIRST, then check Header
      jwtFromRequest: ExtractJwt.fromExtractors([
        (request: Request) => {
          let data = request?.cookies["access_token"];
          if (!data) {
            return null;
          }
          return data;
        },
        ExtractJwt.fromAuthHeaderAsBearerToken(), 
      ]),
      ignoreExpiration: false,
      secretOrKey: 'vsabyfyfsyzwkgel', // Make sure this matches AuthModule
    });
  }

  async validate(payload: any) {
    return payload;
  }
}