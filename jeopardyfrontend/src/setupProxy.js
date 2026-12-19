const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function setupProxy(app) {
    app.use(
        '/gameHub',
        createProxyMiddleware({
            target: 'http://localhost:5238',
            changeOrigin: true,
            ws: true
        })
    );
};
