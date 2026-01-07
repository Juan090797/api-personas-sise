import { pool } from '../database/mysql';
import { Persona } from '../models/persona.model';

export const getPersonas = async() => {
    const [registros] = await pool.query('SELECT * FROM personas');
    console.log('persona.service::getPersonas', registros);
    return registros as Persona[];
}

export const getPersonaById = async(id: number): Promise<Persona | null> => {
    const [registros]: any = await pool.query('SELECT * FROM personas WHERE id = ?', [id]);
    console.log('persona.service::getPersonaById', registros);
    return registros[0] as Persona;
}

export const createPersona = async(numeroDocumento: any) => {
    console.log('persona.service::createPersona', numeroDocumento);
    const url = `https://api.apis.net.pe/v1/dni?numero=${numeroDocumento}`;

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error('Error al obtener los datos de la persona');
    }
    const nuevaPersona = await response.json();
    
    const [resultado]: any = await pool.query(`
        INSERT INTO personas (nombres, apellido_paterno, apellido_materno, tipo_documento, numero_documento)
        VALUES (?, ?, ?, ?, ?)`,
        [
            nuevaPersona.nombres,
            nuevaPersona.apellidoPaterno,
            nuevaPersona.apellidoMaterno,
            nuevaPersona.tipoDocumento == '1' ? 'DNI' : 'OTRO',
            numeroDocumento
        ]
    );

    console.log('persona.service::createPersona::resultado', resultado);

    return {
        id: resultado.insertId,
        nombres: nuevaPersona.nombres,
        apellido_paterno: nuevaPersona.apellidoPaterno,
        apellido_materno: nuevaPersona.apellidoMaterno,
        tipo_documento: nuevaPersona.tipoDocumento == '1' ? 'DNI' : 'OTRO',
        numero_documento: numeroDocumento
    };
}