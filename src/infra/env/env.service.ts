import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { EnvDTO } from "./env";

@Injectable()
export class EnvService {
  constructor(private configService: ConfigService<EnvDTO, true>) {}

  get<T extends keyof EnvDTO>(key: T) {
    return this.configService.get(key, { infer: true });
  }
}
