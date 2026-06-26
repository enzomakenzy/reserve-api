import { applyDecorators } from "@nestjs/common";
import { 
  ApiBearerAuth, 
  ApiForbiddenResponse, 
  ApiOkResponse, 
  ApiOperation, 
  ApiQuery, 
  ApiUnauthorizedResponse 
} from "@nestjs/swagger";
import { ForbiddenDocStructure, UnauthorizedDocStructure } from "@/common/docs/common-responses";

export function FetchAllReservationsDoc() {
  return applyDecorators(
    ApiOperation({ 
      summary: "Lista TODAS as Reservas (Admin)", 
      description: "Retorna uma lista paginada de todas as reservas no sistema. Acesso restrito a administradores. Permite filtrar pelo status da reserva." 
    }),

    ApiBearerAuth(),

    ApiQuery({
      name: "page",
      required: false,
      type: "number",
      description: "Número da página (padrão: 1)",
      example: 1
    }),
    ApiQuery({
      name: "status",
      required: false,
      enum: ["PENDING", "ACTIVE", "CANCELED", "COMPLETED"],
      description: "Filtra as reservas pelo seu status."
    }),

    ApiOkResponse({ 
      description: "Lista de todas as reservas retornada com sucesso.",
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              meta: {
                type: "object",
                properties: {
                  page: { type: "number" },
                  perPage: { type: "number" },
                  total: { type: "number" },
                  totalPages: { type: "number" }
                }
              },
              reservations: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    id: { type: "string", format: "uuid" },
                    startDate: { type: "string", format: "date-time" },
                    endDate: { type: "string", format: "date-time" },
                    status: { type: "string", enum: ["PENDING", "ACTIVE", "CANCELED", "COMPLETED"] },
                    resourceId: { type: "string", format: "uuid" },
                    userId: { type: "string", format: "uuid" },
                    createdAt: { type: "string", format: "date-time" }
                  }
                }
              }
            }
          },
          examples: {
            success: {
              summary: "Exemplo de Retorno",
              value: {
                meta: {
                  page: 1,
                  perPage: 20,
                  total: 1,
                  totalPages: 2
                },
                reservations: [
                  {
                    id: "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
                    startDate: "2026-10-25T14:00:00.000Z",
                    endDate: "2026-10-25T16:00:00.000Z",
                    status: "PENDING",
                    resourceId: "d290f1ee-6c54-4b01-90e6-d701748f0851",
                    userId: "e445b23d-4c3e-4d43-9831-294c7bdf61c7",
                    createdAt: "2026-06-25T10:00:00.000Z"
                  },
                  {
                    id: "3a1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb8a",
                    startDate: "2026-10-26T14:00:00.000Z",
                    endDate: "2026-10-26T16:00:00.000Z",
                    status: "COMPLETED",
                    resourceId: "a290f1ee-6c54-4b01-90e6-d701748f0852",
                    userId: "b445b23d-4c3e-4d43-9831-294c7bdf61c8",
                    createdAt: "2026-06-20T10:00:00.000Z"
                  }
                ]
              }
            }
          }
        }
      }
    }),

    ApiForbiddenResponse(ForbiddenDocStructure),

    ApiUnauthorizedResponse(UnauthorizedDocStructure)
  );
}
