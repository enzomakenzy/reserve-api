import { ForbiddenDocStructure, UnauthorizedDocStructure } from "@/common/docs/common-responses";
import { applyDecorators } from "@nestjs/common";
import { 
  ApiBearerAuth, 
  ApiForbiddenResponse, 
  ApiNoContentResponse, 
  ApiNotFoundResponse, 
  ApiOperation, 
  ApiParam, 
  ApiUnauthorizedResponse 
} from "@nestjs/swagger";

export function ToggleResourceDoc() {
  return applyDecorators(
    ApiOperation({ 
      summary: "Ativar/Desativar Recurso", 
      description: "Alterna o status de disponibilidade de um recurso. Se estiver ativo (isActive: true), será desativado. Se estiver inativo, será ativado. Apenas administradores podem executar esta ação." 
    }),

    ApiBearerAuth(),

    ApiParam({
      name: "id",
      description: "UUID do recurso",
      example: "d290f1ee-6c54-4b01-90e6-d701748f0851"
    }),

    ApiNoContentResponse({ 
      description: "Status do recurso alternado com sucesso. Não retorna corpo na resposta." 
    }),

    ApiNotFoundResponse({ 
      description: "Recurso não encontrado.",
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              message: { type: "string", example: "Resource not found." },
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
