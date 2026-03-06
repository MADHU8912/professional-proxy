const http = require("http");
const httpProxy = require("http-proxy");

const PORT = 3000;
const TARGET = "https://lvrworks.com";

// Create proxy instance
const proxy = httpProxy.createProxyServer({
    target: TARGET,
    changeOrigin: true,
    secure: true
});

// Logging function
function logRequest(req) {
    const now = new Date().toISOString();
    console.log(`[${now}] ${req.method} ${req.url}`);
}

// Create HTTP server
const server = http.createServer((req, res) => {

    logRequest(req);

    proxy.web(req, res, {}, (err) => {
        console.error("Proxy error:", err.message);

        res.writeHead(500, {
            "Content-Type": "text/plain"
        });

        res.end("Proxy server error");
    });

});

// Proxy response event
proxy.on("proxyRes", (proxyRes, req, res) => {
    console.log(`Response received: ${proxyRes.statusCode}`);
});

// Error handling
proxy.on("error", (err, req, res) => {
    console.error("Proxy failed:", err.message);

    if (!res.headersSent) {
        res.writeHead(500, {
            "Content-Type": "text/plain"
        });
    }

    res.end("Proxy connection failed");
});

// Start server
server.listen(PORT, () => {
    console.log(`Professional Proxy running at http://localhost:${PORT}`);
});