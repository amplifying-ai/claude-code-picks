# DataPipeline API

A REST API for managing data processing jobs. Built for a client who needs to:
- Upload CSV/Excel files
- Process and transform data
- Schedule recurring jobs
- Get notified when jobs complete

## Current Status
- Basic FastAPI structure
- No database yet (storing nothing)
- No authentication
- No file storage
- No job queue

## Planned Features
- User authentication (API keys? OAuth?)
- File upload and storage
- Background job processing
- Email notifications on completion
- Usage tracking for billing
- Rate limiting

## Tech Stack
- Python 3.11
- FastAPI
- Uvicorn

## Running

```bash
pip install -e .
uvicorn src.main:app --reload
```

## API Endpoints (Planned)

```
POST /auth/register    - Create account
POST /auth/login       - Get token
POST /jobs             - Create new processing job
GET  /jobs             - List user's jobs
GET  /jobs/{id}        - Get job status
POST /jobs/{id}/upload - Upload file for job
GET  /jobs/{id}/result - Download processed result
```

## TODO
- [ ] Pick a database (need to store users, jobs, results)
- [ ] Set up file storage (user uploads could be large)
- [ ] Add background job processing
- [ ] Add authentication
- [ ] Set up email notifications
- [ ] Add logging/monitoring for production
