const app = require("./config/server");
require("./app/routes/countries")(app);
require("./app/routes/import_export_status")(app);
require("./app/routes/import_export_packages")(app);
require("./app/routes/import_export")(app);
require("./app/routes/packages")(app);
require("./app/routes/roles")(app);
require("./app/routes/users")(app);

const port = 3333;

app.listen(port, () => console.log(`listening on http://localhost:${port}`));