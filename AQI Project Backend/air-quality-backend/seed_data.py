# # seed_data.py
# from datetime import datetime, timedelta, date
# from sqlalchemy.orm import Session
# from db import engine, Base, SessionLocal
# from models import Location, AQIRecord, DailyAvg
# import random

# def seed():
#     Base.metadata.create_all(bind=engine)
#     db: Session = SessionLocal()

#     # Metropolitan cities to seed
#     cities = [
#         "Hyderabad", "Warangal", "Mumbai", "Delhi",
#         "Bangalore", "Chennai", "Kolkata", "Pune",
#         "Ahmedabad", "Surat", "Jaipur", "Lucknow",
#         "Nagpur", "Visakhapatnam", "Bhopal", "Coimbatore"
#     ]

#     for city in cities:
#         loc = db.query(Location).filter(Location.city == city).first()
#         if not loc:
#             loc = Location(city=city, country="India")
#             db.add(loc)
#             db.commit()
#             db.refresh(loc)

#         # Remove existing recent records for this location to avoid duplicates
#         db.query(AQIRecord).filter(AQIRecord.location_id == loc.id).delete()
#         db.query(DailyAvg).filter(DailyAvg.location_id == loc.id).delete()
#         db.commit()

#         # Recent hourly-like records (last 24 hours)
#         now = datetime.utcnow()
#         for i in range(24):
#             record = AQIRecord(
#                 location_id=loc.id,
#                 timestamp=now - timedelta(hours=i),
#                 aqi=random.randint(40, 220),
#                 pm10=round(random.uniform(20, 150), 1),
#                 pm2_5=round(random.uniform(10, 100), 1),
#                 no2=round(random.uniform(5, 80), 1),
#                 co=round(random.uniform(0.2, 2.0), 2),
#                 o3=round(random.uniform(10, 120), 1),
#             )
#             db.add(record)

#         # Daily averages (last 30 days)
#         for i in range(30):
#             d = date.today() - timedelta(days=i)
#             daily = DailyAvg(
#                 location_id=loc.id,
#                 day=d,
#                 aqi_avg=round(random.uniform(50, 160), 1),
#                 pm10_avg=round(random.uniform(30, 130), 1),
#                 pm2_5_avg=round(random.uniform(15, 90), 1),
#                 no2_avg=round(random.uniform(8, 60), 1),
#             )
#             db.add(daily)

#         db.commit()

#     db.close()
#     print("Seeding complete for cities:", ", ".join(cities))

# if __name__ == "__main__":
#     seed()

# seed_data.py
from datetime import datetime, timedelta, date, timezone
from sqlalchemy.orm import Session
from db import engine, Base, SessionLocal
from models import Location, AQIRecord, DailyAvg
import random

def seed():
    Base.metadata.create_all(bind=engine)
    db: Session = SessionLocal()

    cities = [
        "Hyderabad", "Warangal", "Mumbai", "Delhi",
        "Bangalore", "Chennai", "Kolkata", "Pune",
        "Ahmedabad", "Surat", "Jaipur", "Lucknow",
        "Nagpur", "Visakhapatnam", "Bhopal", "Coimbatore"
    ]

    # Inspect actual DailyAvg column names
    daily_cols = {c.name for c in DailyAvg.__table__.columns}

    # A small mapping from our candidate keys to common model column names
    # Add entries here if your model uses different names
    key_map = {
        "aqi_avg": ["aqi_avg", "aqi"],
        "pm10_avg": ["pm10_avg", "pm10"],
        "pm2_5_avg": ["pm2_5_avg", "pm2_5", "pm25", "pm2_5"],
        "no2_avg": ["no2_avg", "no2"],
        "location_id": ["location_id", "location"],
        "day": ["day", "date"]
    }

    def pick_col(candidate_key):
        """Return the first actual column name that matches any alias for candidate_key, or None."""
        aliases = key_map.get(candidate_key, [candidate_key])
        for a in aliases:
            if a in daily_cols:
                return a
        return None

    for city in cities:
        loc = db.query(Location).filter(Location.city == city).first()
        if not loc:
            loc = Location(city=city, country="India")
            db.add(loc)
            db.commit()
            db.refresh(loc)

        # Remove existing recent records for this location to avoid duplicates
        db.query(AQIRecord).filter(AQIRecord.location_id == loc.id).delete()
        db.query(DailyAvg).filter(DailyAvg.location_id == loc.id).delete()
        db.commit()

        # Recent hourly-like records (last 24 hours) using timezone-aware now
        now = datetime.now(timezone.utc)
        for i in range(24):
            record = AQIRecord(
                location_id=loc.id,
                timestamp=now - timedelta(hours=i),
                aqi=random.randint(40, 220),
                pm10=round(random.uniform(20, 150), 1),
                pm2_5=round(random.uniform(10, 100), 1),
                no2=round(random.uniform(5, 80), 1),
                co=round(random.uniform(0.2, 2.0), 2),
                o3=round(random.uniform(10, 120), 1),
            )
            db.add(record)

        # Daily averages (last 30 days) — build kwargs only for actual columns
        for i in range(30):
            d = date.today() - timedelta(days=i)

            # candidate values
            candidate = {
                "location_id": loc.id,
                "day": d,
                "aqi_avg": round(random.uniform(50, 160), 1),
                "pm10_avg": round(random.uniform(30, 130), 1),
                "pm2_5_avg": round(random.uniform(15, 90), 1),
                "no2_avg": round(random.uniform(8, 60), 1),
            }

            # build kwargs using detected column names and mapping
            daily_kwargs = {}
            for key, val in candidate.items():
                col = pick_col(key)
                if col:
                    daily_kwargs[col] = val

            # If no aqi column found at all, skip creating DailyAvg to avoid errors
            if not daily_kwargs:
                continue

            daily = DailyAvg(**daily_kwargs)
            db.add(daily)

        db.commit()

    db.close()
    print("Seeding complete for cities:", ", ".join(cities))

if __name__ == "__main__":
    seed()