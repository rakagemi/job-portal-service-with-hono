# 🚀 Job Portal API — Edge Powered

> Built with <img src="https://hono.dev/images/logo.png" height="18" style="vertical-align:-3px;"> [Hono](https://hono.dev)  on <img src="https://upload.wikimedia.org/wikipedia/commons/9/94/Cloudflare_Logo.png" height="18" style="vertical-align:-3px;"> [Cloudflare Edge](https://workers.cloudflare.com/)

> ⚡ Fast • 🌍 Global • 🔐 Secure

---

## ✨ Overview

A modern backend API for a job portal system, running on the edge using **lightweight and blazing-fast architecture**.

Designed for:

* ⚡ Performance (Edge-first)
* 🧩 Simplicity (Minimal dependencies)
* 🔐 Scalable Auth System (JWT ready)

---

## 🛠 Tech Stack

* 🧠 **Framework:** Hono
* ☁️ **Runtime:** Cloudflare Workers
* 🗄 **Database:** Supabase (PostgreSQL)
* 🧪 **Dev Tooling:** Wrangler
* 🧰 Optional: pnpm

---

## ⚡ Features

* 🔐 Authentication (Login, Register, JWT, Refresh Token)
* 💼 Jobs API (List, Detail, Save)
* 📄 Applications (Apply Job)
* 🧩 Modular architecture (scalable & clean)
* 🌍 Edge deployment (low latency worldwide)

---

## 📦 Installation

### Using pnpm

```bash
pnpm install
pnpm run dev
```

---

## 🚀 Deployment

### npm

```bash
npm run deploy
```


---

## 🔧 Generate Types

Sync Cloudflare bindings:

```bash
npm run cf-typegen
```

Then use it in your app:

```ts
const app = new Hono<{ Bindings: CloudflareBindings }>()
```

---


## 🎨 Philosophy

> Minimal. Fast. Edge-first.

This project avoids unnecessary complexity:

* No heavy frameworks
* No over-engineering
* Just clean, scalable backend logic

---

## ⚠️ Notes

* Free tier deployments may experience cold starts depending on provider
* Optimized for Cloudflare Workers environment

---

## 🌌 Future Improvements

* Admin dashboard
* Role-based access control
* Realtime features
* Analytics & logging

---

## 💡 Inspiration

Built for learning, portfolio, and modern backend experimentation.

---

<div align="left">

## 🌐 Connect with Me

[![Portfolio](https://img.shields.io/badge/Portfolio-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://pancidiuw.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/rakagemi)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/raka-gemi-612b031a9/)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/pancidiuw)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:raka.pancid@email.com)

---

## 🧑‍💻 Author
© 2026 **RAKA GEMI IBRAHIM** · All Rights Reserved.

> Built with 🖤 and way too much coffee. Crafted with ⚡ and curiosity.

</div>

---

## ⭐ Support

If you like this project, give it a star ⭐
