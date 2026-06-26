import { applyDecorators } from "@nestjs/common";
import { ApiBadRequestResponse, ApiBearerAuth, ApiBody, ApiNoContentResponse, ApiNotFoundResponse, ApiOperation, ApiUnauthorizedResponse } from "@nestjs/swagger";

export function CancelReservationDoc() {
  return applyDecorators(
    ApiOperation({ 
      summary: "Cancela uma Reserva", 
      description: "Cancela uma reserva existente mudando seu status para CANCELED. Requer o ID da reserva e o ID do usuário (enviados no corpo da requisição)." 
    }),

    ApiBearerAuth(),

    ApiBody({
      description: "Dados para cancelar a reserva.",
      schema: {
        type: "object",
        required: ["reservationId", "userId"],
        properties: {
          reservationId: {
            type: "string",
            format: "uuid",
            description: "UUID da reserva a ser cancelada"
          },
          userId: {
            type: "string",
            format: "uuid",
            description: "UUID do usuário dono da reserva"
          }
        }
      }
    }),

    ApiNoContentResponse({ 
      description: "Reserva cancelada com sucesso (Status 204). Sem retorno no corpo." 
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

    ApiNotFoundResponse({ 
      description: "Usuário ou Reserva não encontrados.",
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              message: { type: "string" },
              error: { type: "string", example: "Not Found" },
              statusCode: { type: "number", example: 404 }
            }
          }
        }
      }
    }),

    ApiUnauthorizedResponse({
      description: "Acesso não autorizado. Pode ocorrer por falta de JWT, ou por tentar cancelar uma reserva de outro usuário.",
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              message: { type: "string" },
              error: { type: "string", example: "Unauthorized" },
              statusCode: { type: "number", example: 401 }
            }
          },
          examples: {
            jwtMissing: {
              summary: "Token JWT Ausente/Inválido",
              value: {
                message: "Unauthorized",
                statusCode: 401
              }
            },
            notOwner: {
              summary: "Não é o dono da Reserva",
              description: "Disparado quando o ID do usuário enviado não coincide com o dono da reserva (UnauthorizedReservationAccessError).",
              value: {
                message: "You are not authorized to access this reservation.",
                error: "Unauthorized",
                statusCode: 401
              }
            }
          }
        }
      }
    })
  );
}
