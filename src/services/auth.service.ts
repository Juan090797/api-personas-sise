import * as jwt from "jsonwebtoken";
import { env } from "../config/env";
import { JwtPayloadDto } from "../dto/jwt-payload.dto";


export const login = async (username: string, password: string) => {

    //crea la tabla usuarios-sistemas
    //consultar a la base de datos y validar usuario
    //validar la contraseña
    //retornar el token jwt y los datos del usuario de la base de datos

    const isValid = (username === "admin" && password === "admin")

    if(!isValid) {
        throw new Error("credenciales invalidas");
    }

    const payload: JwtPayloadDto = {
        id: 1,
        username,
        email: "administrador@gmail.com.pe",
        role: "administrador"
    }

    const token = jwt.sign(payload, env.JWT_SECRET, {
        expiresIn: Number(env.JWT_EXPIRES_IN)
    });

    return {
        token,
        user: payload
    }
}