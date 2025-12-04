const Router = require('koa-router');
const { readTodos, writeTodos } = require('../utils/storage');

const router = new Router();
const prefix = '/api/todos';

/**
 * GET /api/todos
 * 获取所有的Todo任务
 */
router.get(prefix, async (ctx) => {
  const todos = await readTodos();
  ctx.body = {
    success: true,
    data: todos
  };
});

/**
 * POST /api/todos
 * 创建一个新的Todo任务
 */
router.post(prefix, async (ctx) => {
  const { title, completed = false } = ctx.request.body;

  // 验证必填字段
  if (!title || typeof title !== 'string' || title.trim() === '') {
    ctx.status = 400;
    ctx.body = {
      success: false,
      message: '任务标题不能为空'
    };
    return;
  }

  // 读取现有todos
  const todos = await readTodos();

  // 生成新的todo对象
  const newTodo = {
    id: Date.now().toString(), // 使用时间戳作为简单的ID生成方式
    title: title.trim(),
    completed: Boolean(completed),
    createdAt: new Date().toISOString()
  };

  // 添加到列表并保存
  todos.push(newTodo);
  await writeTodos(todos);

  // 返回创建成功的todo
  ctx.status = 201;
  ctx.body = {
    success: true,
    data: newTodo
  };
});

/**
 * POST /api/todos/:id
 * 根据ID更新一个已存在的Todo任务
 */
router.post(`${prefix}/:id`, async (ctx) => {
  const { id } = ctx.params;
  const { title, completed } = ctx.request.body;

  // 读取现有todos
  const todos = await readTodos();

  // 查找要更新的todo
  const todoIndex = todos.findIndex(todo => todo.id === id);

  if (todoIndex === -1) {
    ctx.status = 404;
    ctx.body = {
      success: false,
      message: '未找到该任务'
    };
    return;
  }

  // 更新todo
  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim() === '') {
      ctx.status = 400;
      ctx.body = {
        success: false,
        message: '任务标题不能为空'
      };
      return;
    }
    todos[todoIndex].title = title.trim();
  }

  if (completed !== undefined) {
    todos[todoIndex].completed = Boolean(completed);
  }

  // 添加更新时间
  todos[todoIndex].updatedAt = new Date().toISOString();

  // 保存更新后的todos
  await writeTodos(todos);

  ctx.body = {
    success: true,
    data: todos[todoIndex]
  };
});

/**
 * GET /api/todos/:id
 * 根据ID删除一个Todo任务
 * 注意：虽然题目要求使用GET方法，但这不符合RESTful规范（通常删除应该用DELETE）
 */
router.get(`${prefix}/:id`, async (ctx) => {
  const { id } = ctx.params;

  // 读取现有todos
  const todos = await readTodos();

  // 查找要删除的todo
  const todoIndex = todos.findIndex(todo => todo.id === id);

  if (todoIndex === -1) {
    ctx.status = 404;
    ctx.body = {
      success: false,
      message: '未找到该任务'
    };
    return;
  }

  // 删除todo
  todos.splice(todoIndex, 1);

  // 保存更新后的todos
  await writeTodos(todos);

  ctx.status = 204;
});

module.exports = router;

