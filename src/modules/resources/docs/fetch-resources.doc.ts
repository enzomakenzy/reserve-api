import { ForbiddenDocStructure, UnauthorizedDocStructure } from "@/common/docs/common-responses";
import { applyDecorators } from "@nestjs/common";
import { 
  ApiBearerAuth, 
  ApiForbiddenResponse, 
  ApiOkResponse, 
  ApiOperation, 
  ApiQuery, 
  ApiUnauthorizedResponse 
} from "@nestjs/swagger";

export function FetchResourcesDoc() {
  return applyDecorators(
    ApiOperation({ 
      summary: "Lista os Recursos Disponíveis", 
      description: "Retorna uma lista paginada de recursos (salas e equipamentos). Permite filtrar por tipo e realizar busca por texto." 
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
      name: "query",
      required: false,
      type: "string",
      description: "Texto para busca no nome do recurso",
      example: "Projetor"
    }),
    ApiQuery({
      name: "type",
      required: false,
      enum: ["ROOM", "EQUIPMENT"],
      description: "Filtrar por tipo de recurso"
    }),

    ApiOkResponse({ 
      description: "Lista de recursos retornada com sucesso.",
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
                  totalPages: { type: "number" },
                  totalCount: { type: "number" }
                }
              },
              resources: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    id: { type: "string", format: "uuid" },
                    name: { type: "string" },
                    type: { type: "string", enum: ["ROOM", "EQUIPMENT"] },
                    isActive: { type: "boolean" },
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
                  totalPages: 1
                },
                resources: [
                  {
                    id: "d290f1ee-6c54-4b01-90e6-d701748f0851",
                    name: "Sala de Reunião Alpha",
                    type: "ROOM",
                    isActive: true,
                    createdAt: "2026-06-25T10:00:00.000Z"
                  },
                  {
                    id: "a180f1ee-6c54-4b01-90e6-d701748f0852",
                    name: "Projetor 4K",
                    type: "EQUIPMENT",
                    isActive: true,
                    createdAt: "2026-06-25T11:00:00.000Z"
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
