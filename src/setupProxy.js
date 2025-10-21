const { createProxyMiddleware } = require('http-proxy-middleware');
// 解决跨域问题
module.exports = function(app) {
  app.use(
    '/deepseek',
    createProxyMiddleware({
      target: 'https://api.chatanywhere.tech/v1/chat/completions',
      changeOrigin: true,
      pathRewrite: { '^/deepseek': '' },
    })
  );
};
