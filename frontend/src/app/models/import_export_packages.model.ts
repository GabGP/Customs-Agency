export class ImportExportPackages {
    tracking_number: number;
    paquete_id: number;

    constructor(
        tracking_number: number,
        package_id: number

    ) {
        this.tracking_number = tracking_number;
        this.paquete_id = package_id;
        
    }
}