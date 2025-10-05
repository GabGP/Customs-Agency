export class Packages {
    id: number;
    usuario_id: number;
    descripcion: string
    fecha_carga_sistema: string | null;
    unidades: number;
    peso_kg: number;
    volumen_m3: number;
    precio_cont_$: number;
    categoria: number;

    constructor(
        package_id: number,
        user_id: number,
        description: string,
        date_system_upload: string | null,
        units: number,
        weight_kg: number,
        volume_m3: number,
        price_$: number,
        category: number
        
    ) {
        this.id = package_id;
        this.usuario_id = user_id;
        this.descripcion = description;
        this.fecha_carga_sistema = date_system_upload;
        this.unidades = units;
        this.peso_kg = weight_kg;
        this.volumen_m3 = volume_m3;
        this.precio_cont_$ = price_$;
        this.categoria = category;

    }
}