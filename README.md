# 📝 便签本 Sticky Notes App

一款简洁美观的桌面便签应用，始终浮动在所有应用之上，帮助你快速记录任务和临时内容。

## ✨ 特性

- 🎯 **始终置顶** - 窗口浮动在所有应用之上，任务随时可见
- ✅ **任务管理** - 快速添加、完成、删除待办事项
- 📄 **快速笔记** - 临时存储复制粘贴的内容
- 💾 **自动保存** - 所有数据自动保存到本地
- ⌨️ **快捷键** - `Cmd+Shift+N` 快速显示/隐藏窗口
- 🎨 **简洁美观** - 现代化设计，半透明背景

## 📦 安装

### 下载安装包
从 [Releases](https://github.com/sweetparty331/sticky-notes-app/releases) 下载最新的 `.dmg` 文件，双击安装即可。

### 从源码运行
```bash
# 克隆仓库
git clone https://github.com/sweetparty331/sticky-notes-app.git
cd sticky-notes-app

# 安装依赖
npm install

# 启动应用
npm start

# 打包应用
npm run build
```

## 🎮 使用方法

### 任务管理
1. 在输入框输入任务内容
2. 按 `Enter` 或点击 `+` 添加任务
3. 点击复选框标记任务完成
4. 鼠标悬停显示删除按钮

### 笔记功能
1. 切换到"笔记"标签
2. 在文本区域输入或粘贴内容
3. 内容会自动保存（2秒延迟）

### 快捷键
- `Cmd+Shift+N` - 显示/隐藏窗口（全局）
- `Cmd+1` - 切换到任务标签
- `Cmd+2` - 切换到笔记标签
- `Cmd+W` - 隐藏窗口
- `Cmd+Q` - 退出应用

## 🛠️ 技术栈

- **框架**: Electron
- **前端**: HTML5 + CSS3 + JavaScript
- **打包**: electron-builder

## 📂 项目结构

```
sticky-notes-app/
├── main.js          # Electron 主进程
├── index.html       # 应用界面
├── style.css        # 样式文件
├── script.js        # 业务逻辑
├── package.json     # 项目配置
├── PRD.md          # 产品需求文档
└── README.md       # 说明文档
```

## 💾 数据存储

数据保存在本地：
- macOS: `~/Library/Application Support/sticky-notes-app/data.json`

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 👤 作者

**sweetparty331**
- GitHub: [@sweetparty331](https://github.com/sweetparty331)
- Email: summerzhang2010@gmail.com

---

⭐ 如果这个项目对你有帮助，请给个 Star！
