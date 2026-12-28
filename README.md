<div align="center">

# Premanand Dalvi — Cloud & DevOps Portfolio

**Gen-Z Frosted Gold & Orange portfolio built with React, Vite, TypeScript & Tailwind CSS — hosted live on AWS Amplify.**

[![Live Website](https://img.shields.io/badge/Live_Portfolio-AWS_Amplify-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white)](https://premanand-dalvi-portfolio.amplify.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Premanand_Dalvi-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/premanand-dalvi-4ab3a2357)
[![GitHub](https://img.shields.io/badge/GitHub-@premanand--dalvi-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/premanand-dalvi)

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Multi--Stage_Nginx-2496ED?style=flat-square&logo=docker&logoColor=white)

### **Live Website:** [https://premanand-dalvi-portfolio.amplify.app/](https://premanand-dalvi-portfolio.amplify.app/)

</div>

---

## Highlights

- **Frosted Gold & Orange Aesthetic** — layered aurora beams, masked golden dot grid, floating diamond sparkles, toggleable frost shimmer particles (saved in `localStorage`), and rotating conic-gradient halos.
- **Interactive Micro-Motion** — cursor-tracking luminous spotlight, 3D magnetic tilt with pointer-tracking specular glare on glass cards, infinite hover-pausing tech stack marquee, live scroll progress bar, and smooth scroll-reveal entrances (`prefers-reduced-motion` safe).
- **Rich Project Architecture Modals** — filter projects (`All`, `AWS & Cloud`, `MERN`) and open any card to inspect its step-by-step cloud pipeline, engineering highlights, and implemented vs. target production controls.
- **Recruiter-Ready UX** — expandable skill tags & experience highlights, one-click copy email/phone with toast feedback, and a frosted **Hire Me** email composer modal.
- **Production Deployment Ready** — includes `amplify.yml` (Node.js 22 CI/CD on AWS Amplify), multi-stage `Dockerfile`, `nginx.conf` (with gzip, caching & `/healthz`), and `.dockerignore`.

---

## Featured Projects

| Project | Domain | Key Stack | Highlight |
| :--- | :--- | :--- | :--- |
| [**StreamVerse**](https://github.com/premanand-dalvi/main-streambyprem) | Cloud-Native Microservices Video Platform | AWS ECS Fargate, ECR (`ap-south-1`), ALB, RDS MySQL 8.4, WAF, CloudFront, Nginx, Spring Boot, React | Decoupled `auth-service` (`:8081`), `video-service` (`:8082`) & Nginx proxy (`:80`); PostgreSQL-to-RDS MySQL 8.4 migration |
| **VaultPulse** | PG & Building Operations Platform | Terraform, Amazon EKS, Jenkins, SonarQube, Trivy, Helm, Route 53, PostgreSQL on EBS | Security-gated CI/CD pipeline with approval gates & scale-to-zero AWS cost control |
| **EdgeVault** | Zero-Trust Temporary File Sharing | Amazon EKS, Ingress-NGINX, NetworkPolicies, EBS CSI, Multi-Stage Docker | Shrunk container image from **600 MB+ to < 25 MB** with default-deny pod isolation |
| **CodeFusionX** | Real-Time Collaborative IDE | React, Node.js, Express.js, MongoDB, Socket.io | Live multi-user coding rooms with WebSocket state sync (Ligand Software Solutions) |

---

## Credentials & Experience

- **Hisan Labs Pvt Ltd** — Cloud Engineer / Support Intern *(Jun 2026 – Dec 2026)*
- **Ligand Software Solutions** — MERN Stack Intern *(Feb 2026 – Apr 2026)*
- **CloudBlitz, Wakad, Pune** — Cloud & DevOps Engineering Training *(Jun 2026 – Dec 2026)*
- **Rani Channamma University (RCUB)** — BCA, Computer Science *(Sep 2023 – May 2026 • **8.58 CGPA**)*
- **Job Simulations:** AWS APAC (Solutions Architecture) · Datacom (Introduction to Cloud) · Deloitte Australia (Data Analytics)
- **Additional Certifications:** MS-CIT & DTP Certified (Maharashtra State Board)

---

## Tech Stack

- **Cloud & Infrastructure:** AWS (ECS Fargate, EC2, EKS, ECR, VPC, IAM, Route 53, CloudFront, AWS WAF, S3, EBS gp3, RDS MySQL 8.4, Secrets Manager, ALB, CloudWatch)
- **Containers & Orchestration:** Docker (multi-stage builds), Docker Compose, Kubernetes YAML, StatefulSets, Helm Charts, Ingress-NGINX, NetworkPolicies, Nginx Reverse Proxy
- **IaC, CI/CD & DevSecOps:** Terraform, Jenkins, Maven, Spring Boot, SonarQube, Trivy, Prometheus, Datadog, Linux, Bash, Git/GitHub
- **Frontend & Full-Stack:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Node.js, Express.js, MongoDB, Socket.io

---

## Project Structure

```text
├── public/
├── src/
│   ├── assets/images/        # Local bundled thumbnails (StreamVerse, VaultPulse, EdgeVault, CodeFusionX)
│   ├── components/           # Navbar, ShinyBackdrop, FrostGlassCard, TechMarquee, ProjectModal, ContactModal, SafeImage
│   ├── data/portfolio.ts     # Structured profile, projects, skills, experience & certificates data
│   ├── App.tsx               # Main portfolio layout & interactions
│   └── index.css             # Tailwind v4 theme tokens & frosted glass / aurora / sheen animations
├── amplify.yml               # AWS Amplify Hosting build spec (Node.js 22 -> dist/)
├── Dockerfile                # Multi-stage build (node:22-alpine -> nginx:1.27-alpine)
├── nginx.conf                # Gzip, static asset caching, SPA routing & /healthz endpoint
├── .dockerignore
├── index.html
├── package.json
└── vite.config.ts
```

---

## Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server (http://localhost:3000)
npm run dev

# 3. Type-check & create production build (outputs to dist/)
npm run lint
npm run build
```

---

## Deployment

### Option 1 — AWS Amplify (Live)
This repo ships with [`amplify.yml`](./amplify.yml) configured for **Node.js 22**, `npm install`, `npm run build`, and `baseDirectory: dist`. Every push to `main` automatically triggers a fresh build and deployment to:

> **https://premanand-dalvi-portfolio.amplify.app/**

### Option 2 — Docker (AWS EC2 / Container Hosting)
```bash
# Build lightweight multi-stage Nginx image
docker build -t premanand-dalvi/portfolio:v1 .

# Run container on port 80 and verify health check
docker run -d --name portfolio -p 80:80 --restart unless-stopped premanand-dalvi/portfolio:v1
curl -i http://127.0.0.1/healthz
```

---

## Contact

- **Name:** Premanand Sudhakar Dalvi
- **Location:** Wakad, Pune, Maharashtra, India
- **Live Portfolio:** [premanand-dalvi-portfolio.amplify.app](https://premanand-dalvi-portfolio.amplify.app/)
- **LinkedIn:** [linkedin.com/in/premanand-dalvi-4ab3a2357](https://www.linkedin.com/in/premanand-dalvi-4ab3a2357)
- **GitHub:** [github.com/premanand-dalvi](https://github.com/premanand-dalvi)
- **Email:** [premananddalvi11@gmail.com](mailto:premananddalvi11@gmail.com)
- **Phone:** +91 89044 88103

---

<div align="center">

<sub>Built &amp; deployed on AWS Amplify by <strong>Premanand Dalvi</strong> · © 2026</sub>

</div>
