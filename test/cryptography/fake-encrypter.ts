import { Encrypter } from "@/infra/cryptography/encrypter";

export class FakeEncrypter implements Encrypter {
  async encrypt(payload: Record<string, unknown>): Promise<string> {
    return JSON.stringify(payload) + "-fake-jwt-token";
  }
}
