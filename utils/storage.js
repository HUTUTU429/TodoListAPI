const fs = require('fs').promises;
const path = require('path');

// 数据文件路径
const DATA_FILE = path.join(__dirname, '../todos.json');

/**
 * 从文件中读取所有Todos
 */
async function readTodos() {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    // 如果文件为空或只有空白字符，返回空数组
    if (!data || data.trim() === '') {
      return [];
    }
    return JSON.parse(data);
  } catch (error) {
    // 如果文件不存在，返回空数组
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

/**
 * 将Todos写入文件
 */
async function writeTodos(todos) {
  try {
    await fs.writeFile(DATA_FILE, JSON.stringify(todos, null, 2), 'utf-8');
  } catch (error) {
    console.error('写入文件失败:', error);
    throw error;
  }
}

module.exports = {
  readTodos,
  writeTodos
};

