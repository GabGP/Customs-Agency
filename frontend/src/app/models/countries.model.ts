export class Countries {
    id: number;
    nombre_pais: string;
    codigo_iso: string;

    constructor(
        country_id: number,
        country_name: string,
        iso_code: string

    ) {
        this.id = country_id;
        this.nombre_pais = country_name;
        this.codigo_iso = iso_code;
        
    }
}