import { Injectable, UnauthorizedException } from "@nestjs/common";
import * as z from "zod";;
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { EnvDTO } from "../env/env";
import { ConfigService } from "@nestjs/config";
import { PrismaService } from "../database/prisma/prisma.service";

const tokenPayloadSchema = z.object({
  sub: z.uuid(),
  role: z.enum(["ADMIN", "COMMON"])
});

export type UserPayload = z.infer<typeof tokenPayloadSchema>;

@Injectable()
export class JwtStrategyService extends PassportStrategy(Strategy) {
  constructor(
    config: ConfigService<EnvDTO, true>,
    private prisma: PrismaService
  ) {
    const secret = config.get("JWT_SECRET", { infer: true });

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: secret,
      algorithms: ["HS256"]
    });
  }

  async validate(payload: UserPayload) {
    const result = tokenPayloadSchema.safeParse(payload);

    if (!result.success) {
      throw new UnauthorizedException("Token format invalid");
    }

    const userPayload = result.data;

    const user = await this.prisma.user.findUnique({
      where: { id: userPayload.sub }
    });

    if (!user) {
      throw new UnauthorizedException("User not found");
    }

    return userPayload;
  }
}
