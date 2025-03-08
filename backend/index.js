const express = require("express");
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const mainRouter = require('./routes/index');

// app.use("/api/vi", mainRouter);
// app.use(path, middleware) means that for any request that starts with /api/v1, Express will forward the request to mainRouter.
// If mainRouter defines endpoints like:
// router.get("/users", (req, res) => {
//     res.send("User list");
// });
// Then a request to GET /api/vi/users will be handled by that route.
app.use("/api/v1",mainRouter);
app.listen(3000);

