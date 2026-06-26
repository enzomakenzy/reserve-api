import { applyDecorators } from "@nestjs/common";
import { ApiBadRequestResponse, ApiBody, ApiOkResponse, ApiOperation, ApiUnauthorizedResponse } from "@nestjs/swagger";

export function AuthenticateDoc() {
  return applyDecorators(
    ApiOperation({ 
      summary: "Realiza o login no sistema", 
      description: "Retorna o token de acesso (JWT) e o perfil do usuário logado." 
    }),
    
    ApiBody({
      description: "Credenciais de acesso do usuário.",
      schema: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: { 
            type: "string", 
            format: "email",
            description: "E-mail do usuário",
            example: "usuario@exemplo.com" 
          },
          password: { 
            type: "string", 
            description: "Senha do usuário",
            example: "SenhaForte123!" 
          }
        }
      }
    }),

    ApiOkResponse({ 
      description: "Autenticação bem-sucedida. Retorna o token JWT e os dados do usuário.",
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              accessToken: { type: "string", description: "Token JWT para ser enviado no Header Authorization nas rotas protegidas." },
              user: {
                type: "object",
                properties: {
                  id: { type: "string", format: "uuid" },
                  name: { type: "string" },
                  email: { type: "string" },
                  role: { type: "string", example: "COMMON" },
                  createdAt: { type: "string", format: "date-time" }
                }
              }
            }
          },
          examples: {
            success: {
              summary: "Login de Sucesso", 
              value: {
                accessToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyLWlkIiw...",
                user: {
                  id: "e445b23d-4c3e-4d43-9831-294c7bdf61c7",
                  name: "Maria Silva",
                  email: "maria.silva@exemplo.com",
                  role: "COMMON",
                  createdAt: "2026-06-25T14:30:00.000Z"
                }
              }
            }
          }
        }
      }
    }),
    
    ApiUnauthorizedResponse({
      description: "Acesso não autorizado devido a credenciais incorretas.",
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              message: { type: "string", example: "Invalid credentials." },
              error: { type: "string", example: "Unauthorized" },
              statusCode: { type: "number", example: 401 }
            }
          }
        }
      }
    }),
    
    ApiBadRequestResponse({ 
      description: "Erro de validação nos dados enviados (ex: e-mail inválido ou senha vazia).",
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
