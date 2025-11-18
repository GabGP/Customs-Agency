const app = require("./config/server");
require("./app/routes/countries")(app);
require("./app/routes/roles")(app);
require("./app/routes/users")(app);
require("./app/routes/employees")(app);
require("./app/routes/services")(app);
require("./app/routes/service_status")(app);
require("./app/routes/pricing")(app);
require("./app/routes/fallback_tables")(app);
require("./app/routes/logs")(app);


const port = 3333;
const host = "localhost"

app.listen(port, () => console.log(`listening on http://${host}:${port}`));