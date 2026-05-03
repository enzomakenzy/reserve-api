import { Global, Module } from "@nestjs/common";
import { HashGenerator } from "./hash-generator";
import { BcryptHasher } from "./bcrypthasher.service";
import { HashComparer } from "./hash-comparer";
import { Encrypter } from "./encrypter";
import { JwtEncrypter } from "./jwt-encrypter.service";

@Global()
@Module({
  providers: [
    { provide: HashGenerator, useClass: BcryptHasher },
    { provide: HashComparer, useClass: BcryptHasher },
    { provide: Encrypter, useClass: JwtEncrypter }
  ],
  exports: [HashGenerator, HashComparer, Encrypter]
})
export class CryptographyModule {}
