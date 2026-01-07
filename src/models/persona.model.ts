export interface Persona {
    id: number;
    nombres: string;
    apellidoPaterno: string;
    apellidoMaterno: string;
    tipoDocumento: string;
    numeroDocumento: string;
}

//cuando usar class en lugar de interface
// Usar class cuando se necesita instanciar objetos con métodos o lógica adicional.
// por ejemplo, si necesitamos métodos para manipular los datos de la persona, podríamos usar una clase:
// para obtener el nombre completo de la persona.|
// Usar interface para definir la forma de un objeto sin lógica adicional.