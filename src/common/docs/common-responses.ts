export const UnauthorizedDocStructure = {
  description: "Acesso não autorizado por falta de token JWT ou token expirado.",
  content: {
    "application/json": {
      schema: {
        type: "object",
        properties: {
          message: { type: "string", example: "Unauthorized" },
          statusCode: { type: "number", example: 401 }
        }
      }
    }
  }
};

export const ForbiddenDocStructure = {
  description: "Acesso negado. O usuário não possui a permissão necessária.",
  content: {
    "application/json": {
      schema: {
        type: "object",
        properties: {
          message: { type: "string", example: "Forbidden resource" },
          error: { type: "string", example: "Forbidden" },
          statusCode: { type: "number", example: 403 }
        }
      }
    }
  }
};
