export class ImportExport {
    id: number;
    codigo_paquete: number;
    pais_origen: number;
    pais_destino: number;
    tracking_number: string;
    status_id: number;

    constructor(
        import_export_id: number,
        package_id: number,
        country_origen: number,
        country_destination: number,
        tracking_number: string,
        status_id: number

    ) {
        this.id = import_export_id;
        this.codigo_paquete = package_id;
        this.pais_origen = country_origen;
        this.pais_destino = country_destination;
        this.tracking_number = tracking_number;
        this.status_id = status_id;
        
    }
}