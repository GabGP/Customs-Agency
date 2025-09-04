const app = require("./config/server");
require("./app/routes/users")(app);
require("./app/routes/tasks")(app);

const port = 3333;

app.listen(port, () => console.log(`listening on http://localhost:${port}`));