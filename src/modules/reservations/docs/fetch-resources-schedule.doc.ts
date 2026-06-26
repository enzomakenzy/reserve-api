import { applyDecorators } from "@nestjs/common";
import { 
  ApiBearerAuth, 
  ApiForbiddenResponse, 
  ApiNotFoundResponse, 
  ApiOkResponse, 
  ApiOperation, 
  ApiParam, 
  ApiQuery,
  ApiUnauthorizedResponse 
} from "@nestjs/swagger";
import { ForbiddenDocStructure, UnauthorizedDocStructure } from "@/common/docs/common-responses";

export function FetchResourcesScheduleDoc() {
  return applyDecorators(
    ApiOperation({ 
      summary: "Busca a agenda de um recurso", 
      description: "Retorna a lista de horários ocupados de um determinado recurso no dia atual (ou na data especificada). Não expõe dados sigilosos (como quem reservou o recurso)."
    }),

    ApiBearerAuth(),

    ApiQuery({
      name: "date",
      required: false,
      type: "string",
      description: "Data para a busca. Se não for informada, será usada a data de hoje.",
      example: "2026-10-25"
    }),

    ApiParam({
      name: "id",
      required: true,
      description: "UUID do recurso",
      example: "d290f1ee-6c54-4b01-90e6-d701748f0851",
      type: "string",
      format: "uuid"
    }),

    ApiOkResponse({ 
      description: "Lista de blocos ocupados do recurso.",
      content: {
        "application/json": {
          schema: {
            type: "array",
            items: {
              type: "object",
              properties: {
                start: { type: "string", format: "date-time" },
                end: { type: "string", format: "date-time" }
              }
            }
          },
          examples: {
            success: {
              summary: "Exemplo de Retorno",
              value: [
                {
                  start: "2026-10-25T10:00:00.000Z",
                  end: "2026-10-25T12:00:00.000Z"
                },
                {
                  start: "2026-10-25T14:00:00.000Z",
                  end: "2026-10-25T16:00:00.000Z"
                }
              ]
            }
          }
        }
      }
    }),

    ApiNotFoundResponse({
      description: "Recurso não encontrado.",
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              message: { type: "string", example: "Resource not found" },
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
