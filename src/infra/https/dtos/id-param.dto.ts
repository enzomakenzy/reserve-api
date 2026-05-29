import z from "zod";

export const idParamSchema = z.uuid("Id inválido.");

export type IdParamDto = z.infer<typeof idParamSchema>;
