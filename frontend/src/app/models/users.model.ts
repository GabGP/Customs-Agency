export class Users {
    id: number;
    nombre: string;
    apellido: string;
    pais: number;
    documento_id: number;
    telefono: number;
    correo: string;
    codigo: string;
    rol: number;

    constructor(
        user_id: number,
        name: string,
        last_name: string,
        country_id: number,
        document_id: number,
        phone_number: number,
        email: string,
        password: string,
        role_id: number

    ) {
        this.id = user_id;
        this.nombre = name;
        this.apellido = last_name
        this.pais = country_id;
        this.documento_id = document_id;
        this.telefono = phone_number;
        this.correo = email;
        this.codigo = password;
        this.rol = role_id;
        
    }
}