# 非遗助残综合信息服务平台

基于 **Astro + Decap CMS + Netlify** 构建的免费静态网站。

---

## 📁 项目结构

```
feiyizhucan/
├── public/
│   ├── admin/          # Decap CMS 管理后台
│   │   ├── index.html
│   │   └── config.yml  # CMS 内容模型配置
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   └── Footer.astro
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── index.astro       # 首页
│   │   ├── policy.astro      # 政策解读
│   │   ├── policy/all.astro  # 政策搜索列表
│   │   ├── heritage.astro    # 非遗助残（含报名表单）
│   │   ├── news.astro        # 咨询中心
│   │   ├── news/activities.astro
│   │   ├── about.astro       # 关于我们
│   │   └── privacy.astro     # 隐私政策
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── tailwind.config.mjs
├── netlify.toml
└── package.json
```

---

## 🚀 本地开发

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev

# 3. 访问
open http://localhost:4321
```

---

## ☁️ 部署到 Netlify（免费）

### 第一步：推送到 GitHub

```bash
git init
git add .
git commit -m "初始化非遗助残网站"
git remote add origin https://github.com/你的用户名/feiyizhucan.git
git push -u origin main
```

### 第二步：连接 Netlify

1. 打开 [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import from Git**
2. 选择你的 GitHub 仓库
3. 构建设置会自动读取 `netlify.toml`，直接点击 **Deploy site**

### 第三步：启用 Netlify Identity（CMS登录）

1. Site Settings → **Identity** → Enable Identity
2. Identity → **Registration** → 改为 **Invite only**
3. Identity → **Git Gateway** → Enable
4. 邀请管理员：Identity → Invite users → 输入管理员邮箱

### 第四步：配置表单通知邮件

1. Site Settings → **Forms** → 点击 `apply-form`
2. **Form notifications** → Add notification → Email notification
3. 设置接收邮件：`feiyizhucan@163.com`
4. 同样为 `enterprise-form` 配置

---

## 📝 内容管理（CMS后台）

部署后访问：`https://你的网站域名/admin/`

**支持管理的内容：**
- 政策文件（助残/非遗两类）
- 助残项目介绍
- 教学视频（粘贴B站iframe链接）
- 过往活动
- 行业资讯
- 成功案例
- 合作伙伴
- 关于我们文案
- 隐私政策

---

## 🎨 设计系统

| 颜色 | 用途 | 值 |
|------|------|-----|
| 主色 | 按钮、强调 | `#E86F33` |
| 主色浅 | 背景、标签 | `#F9A26C` |
| 强调色 | 徽章、次要按钮 | `#FFD966` |
| 暖背景 | 页面背景 | `#FDF6EE` |
| 深文字 | 正文 | `#3D2B1F` |

字体：`ZCOOL XiaoWei`（标题）+ `Noto Sans SC`（正文）

---

## 📧 联系信息

- 邮箱：feiyizhucan@163.com
- 邮编：102488
- 合作伙伴：龙在天皮影基地 / 房山区温馨家园

---

## 🔮 后续扩展建议

1. **访问统计**：在 Layout.astro 中添加 Umami 或 Google Analytics 代码
2. **视频播放计数**：可接入 B 站 API 显示播放量
3. **志愿服务/共创设计**：后续解锁预留占位板块
4. **搜索优化**：各页面已预置 meta 标签，可进一步添加 sitemap
