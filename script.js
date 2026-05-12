const { ipcRenderer } = require('electron');
const fs = require('fs');
const path = require('path');
const os = require('os');

// 数据存储路径
const dataDir = path.join(os.homedir(), 'Library', 'Application Support', 'sticky-notes-app');
const dataFile = path.join(dataDir, 'data.json');

// 确保数据目录存在
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// 数据结构
let appData = {
  tasks: [],
  notes: ''
};

// 加载数据
function loadData() {
  try {
    if (fs.existsSync(dataFile)) {
      const data = fs.readFileSync(dataFile, 'utf8');
      appData = JSON.parse(data);
    }
  } catch (error) {
    console.error('加载数据失败:', error);
  }
}

// 保存数据
function saveData() {
  try {
    fs.writeFileSync(dataFile, JSON.stringify(appData, null, 2), 'utf8');
  } catch (error) {
    console.error('保存数据失败:', error);
  }
}

// 生成唯一 ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// 切换标签页
function switchTab(tabName) {
  const tabs = document.querySelectorAll('.tab');
  const sections = document.querySelectorAll('.section');

  tabs.forEach(tab => tab.classList.remove('active'));
  sections.forEach(section => section.classList.remove('active'));

  if (tabName === 'tasks') {
    tabs[0].classList.add('active');
    document.getElementById('tasks-section').classList.add('active');
  } else if (tabName === 'notes') {
    tabs[1].classList.add('active');
    document.getElementById('notes-section').classList.add('active');
  }
}

// 添加任务
function addTask() {
  const input = document.getElementById('task-input');
  const content = input.value.trim();

  if (!content) return;

  const task = {
    id: generateId(),
    content: content,
    completed: false,
    createdAt: new Date().toISOString()
  };

  appData.tasks.unshift(task);
  saveData();
  renderTasks();

  input.value = '';
  input.focus();
}

// 处理回车键添加任务
function handleTaskEnter(event) {
  if (event.key === 'Enter') {
    addTask();
  }
}

// 切换任务完成状态
function toggleTask(id) {
  const task = appData.tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    task.completedAt = task.completed ? new Date().toISOString() : null;
    saveData();
    renderTasks();
  }
}

// 删除任务
function deleteTask(id) {
  appData.tasks = appData.tasks.filter(t => t.id !== id);
  saveData();
  renderTasks();
}

// 渲染任务列表
function renderTasks() {
  const taskList = document.getElementById('task-list');

  // 排序：未完成的在前，已完成的在后
  const sortedTasks = [...appData.tasks].sort((a, b) => {
    if (a.completed === b.completed) {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }
    return a.completed ? 1 : -1;
  });

  taskList.innerHTML = sortedTasks.map(task => `
    <div class="task-item ${task.completed ? 'completed' : ''}">
      <input type="checkbox"
             ${task.completed ? 'checked' : ''}
             onchange="toggleTask('${task.id}')">
      <span class="task-content">${escapeHtml(task.content)}</span>
      <button class="task-delete" onclick="deleteTask('${task.id}')">×</button>
    </div>
  `).join('');
}

// HTML 转义
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// 窗口控制
function minimizeWindow() {
  const { remote } = require('electron');
  remote.getCurrentWindow().hide();
}

function closeWindow() {
  const { remote } = require('electron');
  remote.app.quit();
}

// 笔记自动保存
let notesTimeout;
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  renderTasks();

  const notesArea = document.getElementById('notes-area');
  notesArea.value = appData.notes;

  notesArea.addEventListener('input', () => {
    clearTimeout(notesTimeout);
    notesTimeout = setTimeout(() => {
      appData.notes = notesArea.value;
      saveData();
    }, 2000);
  });

  // 切换标签时保存笔记
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      appData.notes = notesArea.value;
      saveData();
    });
  });
});

// 窗口关闭前保存
window.addEventListener('beforeunload', () => {
  const notesArea = document.getElementById('notes-area');
  appData.notes = notesArea.value;
  saveData();
});
