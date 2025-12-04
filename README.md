# Todo List API

一个基于 Koa 框架的持久化 Todo List API 服务，支持数据永久保存到本地 JSON 文件。

## 技术栈

- **核心框架**: Koa
- **路由**: koa-router
- **请求体解析**: koa-bodyparser
- **数据存储**: Node.js fs 模块

## 项目结构

```
TodoListAPI/
├── app.js              # 主应用入口文件
├── package.json        # 项目配置文件
├── todos.json          # 数据持久化文件（自动生成）
├── routes/
│   └── todos.js        # Todo 路由处理器
└── utils/
    └── storage.js      # 数据持久化工具模块
```

## 安装依赖

```bash
npm install
```

## 启动服务

```bash
# 开发模式（自动重启）
npm run dev

# 生产模式
npm start
```

服务将运行在 `http://localhost:3000`

## API 接口文档

### 1. 获取所有任务

**请求**
```
GET /api/todos
```

**响应示例**
```json
{
  "success": true,
  "data": [
    {
      "id": "1701234567890",
      "title": "学习 Koa 框架",
      "completed": false,
      "createdAt": "2024-11-27T10:00:00.000Z"
    }
  ]
}
```

### 2. 创建新任务

**请求**
```
POST /api/todos
Content-Type: application/json

{
  "title": "完成作业",
  "completed": false  // 可选，默认为 false
}
```

**响应示例 (201 Created)**
```json
{
  "success": true,
  "data": {
    "id": "1701234567890",
    "title": "完成作业",
    "completed": false,
    "createdAt": "2024-11-27T10:00:00.000Z"
  }
}
```

### 3. 更新任务

**请求**
```
POST /api/todos/:id
Content-Type: application/json

{
  "title": "完成 Koa 作业",  // 可选
  "completed": true          // 可选
}
```

**响应示例 (200 OK)**
```json
{
  "success": true,
  "data": {
    "id": "1701234567890",
    "title": "完成 Koa 作业",
    "completed": true,
    "createdAt": "2024-11-27T10:00:00.000Z",
    "updatedAt": "2024-11-27T11:00:00.000Z"
  }
}
```

**错误响应 (404 Not Found)**
```json
{
  "success": false,
  "message": "未找到该任务"
}
```

### 4. 删除任务

**请求**
```
GET /api/todos/:id
```

**响应**
- 成功: `204 No Content` (无响应体)
- 失败: `404 Not Found`

```json
{
  "success": false,
  "message": "未找到该任务"
}
```

## 测试示例

### 使用 curl 测试

```bash
# 1. 获取所有任务
curl http://localhost:3000/api/todos

# 2. 创建新任务
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"学习Koa框架"}'

# 3. 更新任务（将ID替换为实际的任务ID）
curl -X POST http://localhost:3000/api/todos/1701234567890 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# 4. 删除任务（将ID替换为实际的任务ID）
curl http://localhost:3000/api/todos/1701234567890
```

### 使用 Postman 或其他 API 测试工具

1. 导入以下端点到您的 API 测试工具
2. 设置正确的 HTTP 方法和请求头
3. 按照上述文档发送请求

## 功能特点

✅ **数据持久化**: 所有数据保存在 `todos.json` 文件中，服务器重启后数据不丢失

✅ **完整的 CRUD 操作**: 支持创建、读取、更新和删除操作

✅ **输入验证**: 对必填字段进行验证，返回友好的错误信息

✅ **自动生成 ID**: 使用时间戳自动生成唯一 ID

✅ **时间戳记录**: 自动记录创建时间和更新时间

✅ **错误处理**: 统一的错误处理机制

✅ **请求日志**: 记录所有请求的方法、路径、状态码和响应时间


