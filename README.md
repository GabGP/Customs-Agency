<h1 align="center">Customs Agency</h1>

<p align="center">
  <strong>A web app for a customs agency: clients register shipments, staff move them through customs, and every step is logged.</strong><br>
  Built with Angular, Express and MariaDB as one piece of a class-wide simulation of international trade, where each student played a different organisation.
</p>

<p align="center">
  <img src="docs/media/walkthrough.webp" width="720" alt="Walkthrough of the app: the admin menu, the step-by-step service guide, the shipment registration form with its price estimate, the five workflow states, the country catalogue and the audit log sections">
</p>

> [!NOTE]
> This was one part of a university simulation in which every classmate ran a different organisation (customs authority, tax office, carriers and so on), and the systems talked to each other over a private network. Running it alone works, but anything that depended on the other teams' systems, such as live transport modes and tax categories, falls back to local data or stays empty. It's kept for demonstration and as a record of the project.

---

## What it does

- **Accounts with two roles.** Clients sign up and manage their profile; administrators also get the management screens.
- **Register a shipment.** Choose import or export, transport mode, origin and destination, then declare each package (units, weight, volume, value). The app estimates the cost as you go, from the per-kilo, per-cubic-metre, per-package and per-procedure fees.
- **Follow it through customs.** Every shipment moves through five stages: registration received, pending verification, pending submission of the DUCA (the Central American single customs declaration), pending payment, and completed.
- **Nothing gets lost.** Removed packages are kept with a note explaining why, and every stage (registration, verification, declaration, payment) writes its own audit log, along with which partner system is behind each IP address.
- **Keeps working when partners don't answer.** If another team's service times out, the app warns the user and falls back to its own copy of the data.
- **Manage the reference data.** Countries, transport modes, tax categories, fees and workflow states can all be edited by an administrator.

---

## Screenshots

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/media/admin-menu.jpg" alt="Main menu for an administrator: service information, services and taxes, plus countries, logs and states under Management">
      <br><sub><b>Menu.</b> Administrators get a Management section on top of the client options.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/media/register-shipment.jpg" alt="Shipment registration form with import or export, transport mode, origin, destination, packages and an estimated price, under a warning that a partner service timed out">
      <br><sub><b>Registering a shipment,</b> with the warning shown when a partner system doesn't answer.</sub>
    </td>
  </tr>
  <tr>
    <td valign="top">
      <img src="docs/media/service-steps.jpg" alt="Service information page listing the steps from preparing documents to paying the tax authority">
      <br><sub><b>The process, step by step,</b> as explained to clients.</sub>
    </td>
    <td valign="top">
      <img src="docs/media/workflow-states.jpg" alt="Status table with codes -1 to 3: registration received, pending verification, pending DUCA submission, pending payment, completed">
      <br><sub><b>Workflow states,</b> editable by administrators.</sub>
    </td>
  </tr>
</table>

---

## How it's built

```mermaid
graph LR
    Browser["Angular 20 app<br/>(port 4200)"] -->|JSON over HTTP| API["Express 5 API<br/>(port 3333)"]
    API -->|SQL| DB[("MariaDB<br/>eu_customs_agency")]
    API -.->|requests| Partners["Other teams' systems"]
```

- **Frontend:** Angular 20 with Angular Material, TypeScript and SCSS.
- **Backend:** Node.js with Express 5, talking to the database through the `mariadb` driver.
- **Database:** MariaDB (or MySQL), with foreign keys tying users, shipments, packages, fees and logs together.

---

## Run it

You need Node.js 22, npm, and MariaDB or MySQL running on port 3306.

**1. Database.** Create it and load the schema with its starting data:

```bash
mysql -u root -p -e "CREATE DATABASE eu_customs_agency CHARACTER SET utf8mb4;"
mysql -u root -p --default-character-set=utf8mb4 eu_customs_agency < backend/src/script/script.sql
```

The connection settings (host `localhost`, user `root`, empty password) are in [`backend/src/config/database.js`](backend/src/config/database.js).

**2. Backend.**

```bash
cd backend
npm install
npm start          # http://localhost:3333
```

**3. Frontend.**

```bash
cd frontend
npm install
npm start          # http://localhost:4200
```

The address of the backend (and of the partner systems) is set at the top of [`frontend/src/app/services/backend.ts`](frontend/src/app/services/backend.ts); point `DOMAIN` at `http://localhost:3333` to run everything on one machine.

---

## Reference

### Database tables

| Table | Holds |
| :--- | :--- |
| `codigo_pais` | Countries and their ISO codes |
| `pais_aduanas` | Customs offices per country |
| `rol` | User roles (`ADMIN`, `CLIENT`) |
| `usuarios` | Users (ID number, phone, email, hashed password) |
| `empleados` | Employees linked to user accounts |
| `exportaciones_importaciones` | Shipments: tracking number, DUCA ID, bill of lading, origin and destination |
| `status_imp_exp` | Workflow states (−1 to 3) |
| `paquetes` | Packages in each shipment |
| `paquetes_eliminados` | Removed packages, with the reason |
| `precio_servicio` | Fees per kg, per m³, per package and per procedure |
| `impuestos` | Tax percentage per category |
| `transportes` | Transport modes |
| `logs_*` | Audit logs for registration, verification, DUCA submission and payment |
| `roles_ip` | Which partner system is behind each IP address |

### API

The backend exposes about 55 routes, mostly `POST` with a JSON body. The main ones, by area (all in [`backend/src/app/routes/`](backend/src/app/routes/)):

| Area | Routes |
| :--- | :--- |
| Accounts | `/signup`, `/auth` (log in), `/account-information`, `/account-update`, `/account-login-update`, `/account-role`, `/account-delete` |
| Shipments | `/service-register`, `/service-update`, `/services-pending`, `/services-summary`, `GET /package-service-get/:tracking_number/:documento_id` |
| Removed packages | `/services-packages-deleted`, `/services-package-deleted-recover`, `/services-packages-deleted-delete` |
| Moving through customs | `/service-status-update`, `/service-customs-update`, `/service-duca-update`, `/service-sat-update` |
| Workflow states | `/status`, `/status-add`, `/status-update`, `/status-delete` |
| Reference data | `/countries`, `/country-add`, `/country-update`, `/country-delete`, `GET /transport-get`, `/transport-update`, `GET /taxes-get`, `/taxes-update` |
| Fees | `GET /pricing`, `/pricing-update` |
| Audit logs | `/logs-registration`, `/logs-verification`, `/logs-duca-submition`, `/logs-payment` (each with a `-get` variant), `/role-ip-get` |

Most shipment routes have an `-admin` variant that returns every client's data.

---

Made by [@GabGP](https://github.com/GabGP). Released under the [MIT License](LICENSE).
