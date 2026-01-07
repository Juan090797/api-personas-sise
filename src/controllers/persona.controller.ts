import { Request, Response } from "express";
import * as personaService from '../services/persona.service';
import { personaCrearSchema } from "../schemas/persona.schema";
import { BaseResponse } from "../shared/base-response";
import { STATUS_BAD_REQUEST, STATUS_CREATED, STATUS_INTERNAL_SERVER_ERROR, STATUS_NO_CONTENT } from "../shared/constants";

export const getPersonas = async(req: Request, res: Response) => {
    try {
        const personas = await personaService.getPersonas();
        res.json(BaseResponse.success(personas));
    } catch (error) {
        res.status(STATUS_INTERNAL_SERVER_ERROR).json(BaseResponse.error('Error al obtener las personas'));
    }
}

export const getPersonaById = async(req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id);
        const persona = await personaService.getPersonaById(id);
        if (!persona) {
            return res.status(STATUS_NO_CONTENT).json(BaseResponse.error('Persona no encontrada'));
        }
        res.json(BaseResponse.success(persona));
    } catch (error) {
        res.status(STATUS_INTERNAL_SERVER_ERROR).json(BaseResponse.error('Error al obtener la persona por ID'));
    }
}

export const createPersona = async(req: Request, res: Response) => {
    console.log('persona.controller::createPersona', {body: req.body}); 
    try {
        const { error } = personaCrearSchema.validate(req.body || {});
        if (error) {
            return res.status(STATUS_BAD_REQUEST).json(BaseResponse.error(`Error de validación: ${error.message}`));
        }
        const numeroDocumento = req.body.numeroDocumento;
        const personaCreada = await personaService.createPersona(numeroDocumento);
        res.status(STATUS_CREATED).json(BaseResponse.success(personaCreada, 'Persona creada exitosamente'));
    } catch (error) {
        res.status(STATUS_INTERNAL_SERVER_ERROR).json(BaseResponse.error('Error al crear la persona'));
    }
}
