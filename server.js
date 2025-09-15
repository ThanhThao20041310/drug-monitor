// server.js

const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
const bodyParser = require("body-parser");
const path = require("path");

const connectDB = require("./server/database/connect");  // ✅ sửa path cho đúng

const app = express();

dotenv.config({ path: ".env" });

// log requests
app.use(morgan("tiny"));

// connect MongoDB
connectDB();

// parse request to body-parser
app.use(bodyParser.urlencoded({ extended: true }));

// set view engine
app.set("view engine", "ejs");

// load assets
app.use("/css", express.static(path.resolve(__dirname, "assets/css")));
app.use("/img", express.static(path.resolve(__dirname, "assets/images")));
app.use("/js", express.static(path.resolve(__dirname, "assets/js")));

// load routers
app.use("/", require("./server/routes/routes"));   // ✅ sửa lại đúng file: routes.js

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
// load the routes
app.use('/', require('./server/routes/routes'));

// error handler (luôn để cuối cùng)
const errorHandler = require('./server/middleware/errorHandler');
app.use(errorHandler);

