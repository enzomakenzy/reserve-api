import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { EnvTypeSchema } from "./env";

@Injectable()
export class EnvService {
  constructor(private configService: ConfigService<EnvTypeSchema, true>) {}

  get<T extends keyof EnvTypeSchema>(key: T) {
    return this.configService.get(key, { infer: true });
  }
}
