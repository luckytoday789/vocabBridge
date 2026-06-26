# VocabBridge - 港科广学术英语词汇学习 App

> 🏆 香港科技大学（广州）百万奖金创业大赛参赛项目  
> Helping HKUST(GZ) freshmen bridge the gap between high school English and academic English

## 🎯 项目简介

**VocabBridge** 是一款专为香港科技大学（广州）大一新生设计的学术英语词汇学习Web应用。港科广采用全英教学模式，许多新生在入学后面临学术英语词汇量不足的挑战——尤其是微积分、线性代数、C++编程、大学物理等课程中的专业术语，这些词汇在高中英语中很少涉及。

VocabBridge 通过**游戏化学习 + 间隔重复记忆**的方式，帮助新生提前掌握这些专业词汇，顺利过渡到全英学术环境。

## ✨ 核心功能

### 📖 四大学习模式

| 模式 | 说明 | 适合场景 |
|------|------|---------|
| 🃏 **单词卡片** | 3D翻转卡片，正面显示单词，反面显示释义和例句 | 初次接触新词汇 |
| 🔗 **释义匹配** | 将单词与正确释义配对，类似连连看 | 巩固记忆，检验理解 |
| ✍️ **拼写练习** | 看释义拼写英文单词，字母级正确性检查 | 强化拼写能力 |
| 🔄 **智能复习** | 基于SM-2间隔重复算法的科学复习系统 | 长期记忆保持 |

### 🏆 用户粘性系统

- **每日打卡签到**：连续签到获得递增积分奖励
- **成就徽章系统**：14个成就，涵盖学习量、坚持天数、学科掌握等维度
- **每日任务**：5个每日挑战，完成任务获得积分
- **积分排行榜**：与同学比较学习进度
- **学习统计**：今日/本周/总计学习数据，周学习热力图
- **掌握度追踪**：每个单词0-5级掌握度评分

### 📚 学科词汇库（73个学术词汇）

- ∫ **微积分** (15词) - derivative, integral, limit, convergence...
- 📐 **线性代数** (12词) - matrix, eigenvalue, determinant...
- 💻 **C++ 编程** (14词) - pointer, inheritance, polymorphism...
- ⚛️ **大学物理** (12词) - velocity, momentum, entropy...
- ✍️ **学术写作** (10词) - hypothesis, methodology, paradigm...
- 📊 **数据科学导论** (10词) - algorithm, regression, clustering...

每个词汇包含：音标、英文释义、例句、中文翻译、难度等级。

## 🚀 部署方式

### 方式1：EdgeOne Pages（推荐）

1. 将项目文件上传到 GitHub 仓库
2. 在 EdgeOne Pages 中导入该仓库
3. 自动部署完成

### 方式2：GitHub Pages

```bash
git init
git add .
git commit -m "Initial commit"
git push origin main
# 在 Settings > Pages 中启用 GitHub Pages
```

### 方式3：本地运行

```bash
cd englishapp
python -m http.server 8080
# 访问 http://localhost:8080
```

### 方式4：任何静态托管服务

这是一个纯静态前端应用，可部署到：
- Vercel / Netlify
- Cloud Studio
- 任何静态文件服务器

## 🛠️ 技术栈

- **HTML5** - 语义化结构
- **CSS3** - 现代设计、3D翻转动画、响应式布局
- **Vanilla JavaScript (ES6+)** - 零依赖，纯原生实现
- **localStorage** - 本地数据持久化
- **SM-2 算法** - 科学间隔重复记忆

## 🎮 快捷键

| 按键 | 功能 |
|------|------|
| `空格` / `↑` | 翻转单词卡片 |
| `←` / `→` | 切换上一个/下一个单词 |
| `1` | 标记为"不认识" |
| `2` | 标记为"有点印象" |
| `3` | 标记为"已掌握" |
| `Enter` | 提交拼写答案 |

## 📂 项目结构

```
englishapp/
├── index.html      # 主页面结构
├── styles.css      # 完整样式表（响应式）
├── app.js          # 核心应用逻辑
├── data.js         # 词汇数据库 + 成就/任务配置
└── README.md       # 项目说明
```

## 🏫 参赛信息

- **赛事**：2026年广州科技创新创业大赛全球赛暨香港科技大学百万奖金创业大赛广州赛
- **主题**：创在广州
- **赛道**：港澳台赛道 / 海外赛道
- **组别**：大学生组别
- **学校**：香港科技大学（广州）

## 📝 License

MIT License - 仅供学习交流使用
