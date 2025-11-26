from datetime import datetime, date
from sqlalchemy import Column, Integer, Float, String, DateTime, Date
from pydantic import BaseModel
from db import Base

class Location(Base):
  __tablename__ = "locations"
  id = Column(Integer, primary_key=True, index=True)
  city = Column(String, index=True)
  country = Column(String, index=True)

class AQIRecord(Base):
  __tablename__ = "aqi_records"
  id = Column(Integer, primary_key=True, index=True)
  location_id = Column(Integer, index=True)
  timestamp = Column(DateTime, default=datetime.utcnow, index=True)
  aqi = Column(Integer)
  pm10 = Column(Float)
  pm2_5 = Column(Float)
  no2 = Column(Float)
  co = Column(Float)
  o3 = Column(Float)

class DailyAvg(Base):
  __tablename__ = "daily_avg"
  id = Column(Integer, primary_key=True, index=True)
  location_id = Column(Integer, index=True)
  day = Column(Date, index=True)
  aqi_avg = Column(Float)

class AQICurrent(BaseModel):
  city: str
  aqi: int
  status: str
  pm10: float
  pm2_5: float
  no2: float
  co: float
  o3: float
  timestamp: datetime

class TrendPoint(BaseModel):
  day: date
  aqi_avg: float

class Prediction(BaseModel):
  city: str
  horizon: str
  predicted_aqi: float

class Advisory(BaseModel):
  aqi: int
  category: str
  advice: str