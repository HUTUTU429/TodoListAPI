const Koa = require('koa');
const bodyParser = require('koa-bodyparser');
const todosRouter = require('./routes/todos');

// 创建Koa实例
const app = new Koa();

// 配置端口
const PORT = process.env.PORT || 3000;

// 错误处理中间件
app.use(async (ctx, next) => {
  try {
    await next();
  } catch (err) {
    console.error('服务器错误:', err);
    ctx.status = err.status || 500;
    ctx.body = {
      success: false,
      message: err.message || '服务器内部错误'
    };
  }
});

// 使用body-parser中间件解析JSON请求体
app.use(bodyParser());

// 日志中间件
app.use(async (ctx, next) => {
  const start = Date.now();
  await next();
  const ms = Date.now() - start;
  console.log(`${ctx.method} ${ctx.url} - ${ctx.status} - ${ms}ms`);
});

// 使用todos路由
app.use(todosRouter.routes());
app.use(todosRouter.allowedMethods());

// 根路由
app.use(async (ctx) => {
  if (ctx.url === '/') {
    ctx.body = {
      success: true,
      message: '欢迎使用Todo List API',
      endpoints: {
        'GET /api/todos': '获取所有任务',
        'POST /api/todos': '创建新任务',
        'POST /api/todos/:id': '更新任务',
        'GET /api/todos/:id': '删除任务'
      }
    };
  }
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 Todo List API 服务已启动`);
  console.log(`📍 服务器地址: http://localhost:${PORT}`);
  console.log(`📝 API文档: http://localhost:${PORT}/`);
});

module.exports = app;

