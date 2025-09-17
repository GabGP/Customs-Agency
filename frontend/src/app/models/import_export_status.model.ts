export class ImportExportStatus {
    id: number;
    descripcion: string;

    constructor(
        status_id: number,
        description: string

    ) {
        this.id = status_id;
        this.descripcion = description;
        
    }
}