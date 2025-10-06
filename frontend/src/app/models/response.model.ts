import { Countries } from "./countries.model";
import { ImportExport } from "./import_export.model";
import { ImportExportPackages } from "./import_export_packages.model";
import { ImportExportStatus } from "./import_export_status.model";
import { Packages } from "./packages.model";
import { Roles } from "./roles.model";
import { Users } from "./users.model";

export class CountriesResponse {
    status: number;
    message: string;
    data: Countries[] | null;

    constructor(
        status: number,
        message: string,
        data: Countries[] | null
    ) {
        this.status = status;
        this.message = message;
        this.data = data;
    }
}

export class ImportExportStatusResponse {
    status: number;
    message: string;
    data: ImportExportStatus[] | null;

    constructor(
        status: number,
        message: string,
        data: ImportExportStatus[] | null
    ) {
        this.status = status;
        this.message = message;
        this.data = data;
    }
}

export class ImportExportPackagesResponse {
    status: number;
    message: string;
    data: ImportExportPackages[] | any[] | null;

    constructor(
        status: number,
        message: string,
        data: ImportExportPackages[] | any[] | null
    ) {
        this.status = status;
        this.message = message;
        this.data = data;
    }
}

export class ImportExportResponse {
    status: number;
    message: string;
    data: ImportExport[] | null;

    constructor(
        status: number,
        message: string,
        data: ImportExport[] | null
    ) {
        this.status = status;
        this.message = message;
        this.data = data;
    }
}

export class PackagesResponse {
    status: number;
    message: string;
    data: Packages[] | null;

    constructor(
        status: number,
        message: string,
        data: Packages[] | null
    ) {
        this.status = status;
        this.message = message;
        this.data = data;
    }
}

export class RolesResponse {
    status: number;
    message: string;
    data: Roles[] | null;

    constructor(
        status: number,
        message: string,
        data: Roles[] | null
    ) {
        this.status = status;
        this.message = message;
        this.data = data;
    }
}

export class UsersResponse {
    status: number;
    message: string;
    data: Users[] | null;

    constructor(
        status: number,
        message: string,
        data: Users[] | null
    ) {
        this.status = status;
        this.message = message;
        this.data = data;
    }
}