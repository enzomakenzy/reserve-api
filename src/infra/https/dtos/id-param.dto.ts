import * as z from "zod";;

export const idParamSchema = z.uuid("Invalid id");

export type IdParamDto = z.infer<typeof idParamSchema>;
