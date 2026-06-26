import { ZodValidationPipe } from "@/infra/pipes/zod-validation.pipe";
import { Body, Controller, HttpCode, Post, UnauthorizedException, UsePipes } from "@nestjs/common";
import { type authenticateBodyDTO, authenticateBodySchema } from "../dtos/authentication.dto";
import { AuthenticateUseCase } from "../use-cases/authenticate.use-case";
import { WrongCredentialsError } from "../use-cases/errors/wrong-credentials.error";
import { Public } from "@/infra/auth/public.decorator";

@Controller("/auth/login")
@Public()
export class AuthenticateController {
  constructor(private authenticateUseCase: AuthenticateUseCase) {}
  
  @Post()
  @HttpCode(200)
  @UsePipes(new ZodValidationPipe(authenticateBodySchema))
  async handle(@Body() body: authenticateBodyDTO) {
    const { email, password } = body;

    try {
      const { accessToken, user } = await this.authenticateUseCase.execute({
        email,
        password
      });
  
      return {
        accessToken,
        user
      };
    } catch (error) {
      if (error instanceof WrongCredentialsError) {
        throw new UnauthorizedException(error.message);
      }

      throw error;
    }
  }
}
