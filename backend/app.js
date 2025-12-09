import express from 'express';
import path    from 'path';
import cors    from 'cors';

import apiRoutes        from "./routes/routes.js";
import { errorHandler } from './middlewares/error-handler.js';

const app       = express(); // server instance
const __dirname = path.resolve(); // current directory

// handle cors.
app.use (cors({
    origin         : "http://localhost:5173",
    methods        : ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders : ["Content-Type", "Authorization"]
}));

// convert incoming application/json to js-object, and attach to req.body
app.use (express.json());

// API endpoints


app.get("/api/health", (req, res) => {
    return res.json({
        status: "OK",
        message: "Server health healthy"
    });
});

// handle "/api" routes via apiRouter middleware.
app.use('/api', apiRoutes);


// SPA fallback

// serve static files from here
const staticPath = path.join(__dirname, '../frontend/dist');
app.use(express.static(staticPath));

// use catch-all route, single client-side routing handles rest.
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(staticPath, 'index.html')); // serve main HTML file
});

app.use(errorHandler);

export default app;