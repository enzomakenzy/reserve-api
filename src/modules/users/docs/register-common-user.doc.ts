import { applyDecorators } from "@nestjs/common";
import { ApiBadRequestResponse, ApiBody, ApiConflictResponse, ApiCreatedResponse, ApiOperation } from "@nestjs/swagger";

export function RegisterCommonUserDoc() {
  return applyDecorators(
    ApiOperation({ 
      summary: "Cadastra um novo Usuário Comum", 
      description: "Cria um novo usuário comum (COMMON). Rota pública, não requer autenticação para o próprio usuário se registrar." 
    }),

    ApiBody({
      description: "Dados básicos para criação da conta.",
      schema: {
        type: "object",
        required: ["name", "email", "password"],
        properties: {
          name: { 
            type: "string", 
            maxLength: 175, 
            description: "Nome completo do usuário",
            example: "Maria Silva" 
          },
          email: { 
            type: "string", 
            format: "email",
            maxLength: 200,
            description: "E-mail para login",
            example: "maria.silva@exemplo.com" 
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
      description: "Usuário comum criado com sucesso." 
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
    })
  );
}
