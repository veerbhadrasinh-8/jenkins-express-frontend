# Express frontend

Run `npm ci`, `npm test`, then `npm start` with Node.js 18+. Listens on port 3000; proxies /api/health to BACKEND_URL (default http://127.0.0.1:5000). Jenkinsfile deploys through systemd on the shared EC2 instance.
