import Joi from "joi";

export const personaCrearSchema = Joi.object({
    numeroDocumento: Joi.string().required().length(8)
    .messages({
        'string.base': `"numeroDocumento" debe ser un texto`,
        'string.empty': `"numeroDocumento" no puede estar vacío`,
        'string.length': `"numeroDocumento" debe tener {#limit} caracteres`,
        'any.required': `"numeroDocumento" es un campo obligatorio`,
    }),
});
