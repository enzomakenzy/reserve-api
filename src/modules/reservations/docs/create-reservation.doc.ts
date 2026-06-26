import { ForbiddenDocStructure, UnauthorizedDocStructure } from "@/common/docs/common-responses";
import { applyDecorators } from "@nestjs/common";
import { ApiBadRequestResponse, ApiBearerAuth, ApiBody, ApiCreatedResponse, ApiForbiddenResponse, ApiNotFoundResponse, ApiOperation, ApiUnauthorizedResponse } from "@nestjs/swagger";

export function CreateReservationDoc() {
  return applyDecorators(
    ApiOperation({ 
      summary: "Cria uma nova Reserva", 
      description: "Permite que um usuário (Administrador ou Comum) reserve um recurso (sala ou equipamento) especificando a data de início e fim. O ID do usuário é obtido pelo token JWT." 
    }),

    ApiBearerAuth(),

    ApiBody({
      description: "Dados para a criação da reserva.",
      schema: {
        type: "object",
        required: ["startDate", "endDate", "resourceId"],
        properties: {
          startDate: { 
            type: "string", 
            format: "date-time", 
            description: "Data e hora de início da reserva",
            example: "2026-10-25T14:00:00.000Z" 
          },
          endDate: { 
            type: "string", 
            format: "date-time",
            description: "Data e hora de término da reserva",
            example: "2026-10-25T16:00:00.000Z" 
          },
          resourceId: {
            type: "string",
            format: "uuid",
            description: "UUID do recurso sendo reservado"
          }
        }
      }
    }),

    ApiCreatedResponse({ 
      description: "Reserva criada com sucesso (Status 201)." 
    }),

    ApiBadRequestResponse({ 
      description: "Erro de validação ou de Regra de Negócio.",
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              message: { type: "string" },
              error: { type: "string", example: "Bad Request" },
              statusCode: { type: "number", example: 400 }
            }
          },
          examples: {
            validationError: {
              summary: "Erro de Validação (Zod)",
              value: {
                message: "Validation failed",
                error: "Bad Request",
                statusCode: 400
              }
            },
            invalidDates: {
              summary: "Datas Inválidas",
              description: "Ocorre se a data de início for no passado ou a data de fim for antes da data de início.",
              value: {
                message: "The start date cannot be before the current date.",
                error: "Bad Request",
                statusCode: 400
              }
            },
            resourceInactive: {
              summary: "Recurso Inativo",
              value: {
                message: "This resource is inactive and cannot be reserved.",
                error: "Bad Request",
                statusCode: 400
              }
            },
            resourceUsed: {
              summary: "Recurso Indisponível",
              description: "Ocorre se já existir uma reserva (não cancelada) para esse recurso conflitante com as datas informadas.",
              value: {
                message: "This resource is already reserved for the requested period.",
                error: "Bad Request",
                statusCode: 400
              }
            }
          }
        }
      }
    }),

    ApiNotFoundResponse({ 
      description: "Usuário ou Recurso não encontrados.",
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

    ApiForbiddenResponse(ForbiddenDocStructure),

    ApiUnauthorizedResponse(UnauthorizedDocStructure)
  );
}
