
// import app
import app from "./app";
import { config } from "./config";

// read port 
const PORT = config.server.PORT || 5000;

// start server
app.listen(config.server.PORT, () => {
    console.log(`Server running on port ${PORT}: http://localhost:${PORT}`);
});