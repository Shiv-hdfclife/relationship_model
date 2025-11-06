const connectDB = require("./config/db");
connectDB();

// Run specific task files
require("./tasks/oneToOne");
// require("./tasks/oneToMany");
// require("./tasks/manyToMany");
