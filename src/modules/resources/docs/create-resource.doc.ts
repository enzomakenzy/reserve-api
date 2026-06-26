import { ForbiddenDocStructure, UnauthorizedDocStructure } from "@/common/docs/common-responses";
import { applyDecorators } from "@nestjs/common";
import { 
  ApiBadRequestResponse, 
  ApiBearerAuth, 
  ApiBody, 
  ApiCreatedResponse, 
  ApiForbiddenResponse, 
  ApiOperation, 
  ApiUnauthorizedResponse 
} from "@nestjs/swagger";

export function CreateResourceDoc() {
  return applyDecorators(
    ApiOperation({ 
      summary: "Cria um novo Recurso (Sala ou Equipamento)", 
      description: "Permite a criação de um recurso que poderá ser reservado. Apenas administradores (ADMIN) podem criar novos recursos." 
    }),

    ApiBearerAuth(),

    ApiBody({
      description: "Dados do recurso a ser criado.",
      schema: {
        type: "object",
        required: ["name", "type"],
        properties: {
          name: { 
            type: "string", 
            minLength: 3,
            maxLength: 175, 
            description: "Nome do recurso (ex: Sala de Reunião A, Projetor 4K)",
            example: "Sala de Reunião Alpha" 
          },
          type: { 
            type: "string", 
            enum: ["ROOM", "EQUIPMENT"],
            description: "Tipo do recurso",
            example: "ROOM" 
          }
        }
      }
    }),

    ApiCreatedResponse({ 
      description: "Recurso criado com sucesso." 
    }),

    ApiBadRequestResponse({ 
      description: "Erro de validação nos dados enviados (ex: tipo de recurso inválido ou nome curto demais).",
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
