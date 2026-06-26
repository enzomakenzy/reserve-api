import { ForbiddenDocStructure, UnauthorizedDocStructure } from "@/common/docs/common-responses";
import { applyDecorators } from "@nestjs/common";
import { ApiBearerAuth, ApiForbiddenResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiUnauthorizedResponse } from "@nestjs/swagger";

export function GetOwnProfileDoc() {
  return applyDecorators(
    ApiOperation({ 
      summary: "Busca o perfil do Usuário Logado (Me)", 
      description: "Retorna os detalhes do perfil do usuário autenticado com base no ID guardado no token jwt." 
    }),

    ApiBearerAuth(),

    ApiOkResponse({ 
      description: "Perfil encontrado com sucesso.",
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              id: { type: "string", format: "uuid" },
              name: { type: "string" },
              email: { type: "string" },
              role: { type: "string", example: "COMMON" },
              createdAt: { type: "string", format: "date-time" }
            }
          },
          examples: {
            adminProfile: {
              summary: "Perfil de Admin",
              value: {
                id: "550e8400-e29b-41d4-a716-446655440000",
                name: "João Administrador",
                email: "admin@reserve.com",
                role: "ADMIN",
                createdAt: "2026-03-27T10:00:00.000Z"
              }
            },
            commonProfile: {
              summary: "Perfil de Usuário Comum",
              value: {
                id: "660e8400-e29b-41d4-a716-446655440001",
                name: "Maria Silva",
                email: "maria.silva@exemplo.com",
                role: "COMMON",
                createdAt: "2026-01-05T09:00:00.000Z"
              }
            }
          }
        }
      }
    }),
    
    ApiNotFoundResponse({ 
      description: "Usuário não encontrado.",
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              message: { type: "string", example: "User not found." },
              error: { type: "string", example: "Not Found" },
              statusCode: { type: "number", example: 404 }
            }
          }
        }
      }
    }),

    ApiForbiddenResponse(ForbiddenDocStructure),

    ApiUnauthorizedResponse(UnauthorizedDocStructure)
  );
}
