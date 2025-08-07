# Blood Test PDF Analyzer — FastAPI + Next.js

Complete, runnable template:
- **Auth**: JWT (register/login), roles (user/admin)
- **Uploads**: PDF upload and storage to volume
- **AI**: Simple PDF text extraction + heuristic analysis (extendable)
- **Analytics**: Global counts + dashboard chart
- **Admin**: Users and analyses lists
- **Profile**: Edit full name + password

## Quick Start (Docker Compose)

```bash
cp .env.example .env
docker compose up --build
```

Then open:
- Frontend: http://localhost:3000
- Backend: http://localhost:8000/docs

Login with admin:
- Email: `admin@example.com`
- Password: `AdminStrong!2025`

## Local Dev (no Docker)

Backend:
```bash
cd backend
pip install poetry==1.8.3
poetry install
uvicorn app.main:app --reload
```

Frontend:
```bash
cd frontend
npm install
npm run dev
```

## Extending the Analyzer
- Replace `app/ai/analyzer.py` with your ML pipeline: call out to an LLM, a hosted model, or a rules engine.
- Store structured results in a JSON column (change `findings` to JSONB) and add trend charts.

## Security Notes
- Switch to httpOnly cookies and CSRF for production.
- Validate PDF content; consider antivirus scanning.
- Enforce file size limits and rate limiting.

## License
MIT
