import { ForbiddenDocStructure, UnauthorizedDocStructure } from "@/common/docs/common-responses";
import { applyDecorators } from "@nestjs/common";
import { ApiBadRequestResponse, ApiBearerAuth, ApiBody, ApiConflictResponse, ApiCreatedResponse, ApiForbiddenResponse, ApiOperation, ApiUnauthorizedResponse } from "@nestjs/swagger";

export function RegisterAdminUserDoc() {
  return applyDecorators(
    ApiOperation({ 
      summary: "Cadastra um novo Usuário Administrador", 
      description: "Cria um novo usuário com privilégios de administrador (ADMIN). Apenas administradores já autenticados podem criar outros administradores." 
    }),

    ApiBearerAuth(),

    ApiBody({
      description: "Dados básicos para criação da conta.",
      schema: {
        type: "object",
        required: ["name", "email", "password"],
        properties: {
          name: { 
            type: "string", 
            maxLength: 175, 
            description: "Nome completo do administrador",
            example: "Carlos Diretor" 
          },
          email: { 
            type: "string", 
            format: "email",
            maxLength: 200,
            description: "E-mail para login",
            example: "carlos.diretor@reserve.com" 
          },
          password: { 
            type: "string", 
            minLength: 6,
            maxLength: 100,
            description: "Senha forte (deve conter minúscula, maiúscula, número e caractere especial).",
            example: "SenhaForte123!" 
          }
        }
      }
    }),

    ApiCreatedResponse({ 
      description: "Administrador criado com sucesso." 
    }),

    ApiConflictResponse({
      description: "Conflito de dados.",
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              message: { type: "string" },
              error: { type: "string", example: "Conflict" },
              statusCode: { type: "number", example: 409 }
            }
          },
          examples: {
            emailAlreadyExists: {
              summary: "E-mail Já em Uso",
              description: "Ocorre quando o e-mail informado já pertence a outro usuário cadastrado.",
              value: {
                message: "User with same e-mail already exists.",
                error: "Conflict",
                statusCode: 409
              }
            }
          }
        }
      }
    }),

    ApiBadRequestResponse({ 
      description: "Erro de validação nos dados enviados.",
      schema: {
        type: "object",
        properties: {
          statusCode: { type: "number", example: 400 },
          message: { type: "string", example: "Validation failed" },
          error: { type: "string", example: "Bad Request" }
        }
      }
    }),

    ApiForbiddenResponse(ForbiddenDocStructure),

    ApiUnauthorizedResponse(UnauthorizedDocStructure)
  );
}
