import asyncio
import os
from sqlalchemy import select
from app.db.sqlite import init_db, AsyncSessionLocal
from app.models.paper import Paper

async def main():
    print("Checking SQLite database for uploaded papers...")
    # Initialize SQLite DB
    from app.db.sqlite import engine
    
    async with AsyncSessionLocal() as session:
        result = await session.execute(select(Paper))
        papers = result.scalars().all()
        
        print(f"\nTotal papers in database: {len(papers)}")
        for idx, p in enumerate(papers):
            print(f"{idx+1}. ID: {p.paper_id} | File: {p.filename} | Title: {p.title} | Status: {p.status} | Uploaded: {p.upload_date}")
            
if __name__ == "__main__":
    asyncio.run(main())
