export class ImportExport {
    tracking_number: number;
    pais_origen: number;
    pais_destino: number;
    status_id: number;

    constructor(
        tracking_number: number,
        country_origen: number,
        country_destination: number,
        status_id: number

    ) {
        this.tracking_number = tracking_number;
        this.pais_origen = country_origen;
        this.pais_destino = country_destination;
        this.status_id = status_id;
        
    }
}