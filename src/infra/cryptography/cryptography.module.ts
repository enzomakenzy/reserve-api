import { Global, Module } from "@nestjs/common";
import { HashGenerator } from "./hash-generator";
import { BcryptHasher } from "./bcryptjs.service";
import { HashComparer } from "./hash-comparer";

@Global()
@Module({
  providers: [
    { provide: HashGenerator, useClass: BcryptHasher },
    { provide: HashComparer, useClass: BcryptHasher }
  ],
  exports: [HashGenerator, HashComparer]
})
export class CryptographyModule {}
