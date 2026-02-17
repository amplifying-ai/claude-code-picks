"""
Database models for DataPipeline API

TODO: Pick an ORM and set this up properly
Options considered:
- SQLAlchemy (most popular, but verbose)
- SQLModel (by FastAPI creator, nice integration)
- Tortoise ORM (async-first)
- Raw SQL with asyncpg?

For now, just defining the schema we'll need.
"""

from dataclasses import dataclass
from datetime import datetime
from typing import Optional
from enum import Enum


class JobStatus(Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    COMPLETED = "completed"
    FAILED = "failed"


@dataclass
class User:
    id: str
    email: str
    hashed_password: str
    api_key: Optional[str]
    created_at: datetime


@dataclass
class Job:
    id: str
    user_id: str
    name: str
    description: Optional[str]
    status: JobStatus
    schedule: Optional[str]  # cron expression
    input_file_url: Optional[str]  # where we stored their upload
    output_file_url: Optional[str]  # where to get the result
    error_message: Optional[str]
    created_at: datetime
    started_at: Optional[datetime]
    completed_at: Optional[datetime]


@dataclass
class UsageRecord:
    """Track API usage for billing"""
    id: str
    user_id: str
    job_id: str
    bytes_processed: int
    processing_time_ms: int
    created_at: datetime


# TODO: Set up actual database tables
# Need to decide on:
# 1. Which database? (Postgres seems right for this)
# 2. Which ORM?
# 3. Migrations strategy
