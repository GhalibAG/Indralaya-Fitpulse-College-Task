# Indralaya Fitpulse — College Task

Project web Next.js (App Router + TypeScript + Tailwind CSS) untuk tugas kuliah **Indralaya Fitpulse**.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## CI/CD & Deployment
- **CI (GitHub Actions)**: Otomatis menjalankan `npm run lint` dan `npm run build` pada setiap `push` dan `pull_request` ke branch `main` (lihat `.github/workflows/ci.yml`).
- **CD (Vercel)**: Hubungkan repository GitHub ini ke [Vercel](https://vercel.com) untuk auto-deploy gratis di setiap push ke `main` dan preview URL di setiap Pull Request.
