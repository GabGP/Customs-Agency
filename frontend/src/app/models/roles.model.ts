export class Roles {
    id: number;
    nombre_rol: string;

    constructor(
        role_id: number,
        role_name: string

    ) {
        this.id = role_id;
        this.nombre_rol = role_name;
        
    }
}