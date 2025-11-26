from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from statistics import mean

from db import Base, engine, get_db
from models import AQIRecord, Location, DailyAvg, AQICurrent, TrendPoint, Prediction, Advisory

app = FastAPI(title="Air Quality Backend", version="1.0.0")
Base.metadata.create_all(bind=engine)

app.add_middleware(
  CORSMiddleware,
  allow_origins=["http://localhost:3000"],
  allow_credentials=True,
  allow_methods=["*"],
  allow_headers=["*"],
)

def aqi_category(aqi: int) -> tuple[str, str]:
  if aqi <= 50: return "Good", "Air quality is satisfactory."
  if aqi <= 100: return "Moderate", "Consider outdoor activities."
  if aqi <= 150: return "Unhealthy for Sensitive Groups", "Sensitive individuals should reduce prolonged exertion."
  if aqi <= 200: return "Unhealthy", "Limit outdoor time."
  if aqi <= 300: return "Very Unhealthy", "Avoid outdoor activity."
  return "Hazardous", "Stay indoors."

@app.get("/aqi/current", response_model=AQICurrent)
def current(city: str = "Hyderabad", db: Session = Depends(get_db)):
  loc = db.query(Location).filter(Location.city == city).first()
  if not loc: raise HTTPException(404, "City not found")
  rec = db.query(AQIRecord).filter(AQIRecord.location_id == loc.id).order_by(AQIRecord.timestamp.desc()).first()
  if not rec: raise HTTPException(404, "No AQI records")
  cat, _ = aqi_category(rec.aqi)
  return AQICurrent(city=city, aqi=rec.aqi, status=cat, pm10=rec.pm10, pm2_5=rec.pm2_5, no2=rec.no2, co=rec.co, o3=rec.o3, timestamp=rec.timestamp)

@app.get("/aqi/trend", response_model=list[TrendPoint])
def trend(city: str = "Hyderabad", days: int = 30, db: Session = Depends(get_db)):
  loc = db.query(Location).filter(Location.city == city).first()
  if not loc: raise HTTPException(404, "City not found")
  rows = (db.query(DailyAvg).filter(DailyAvg.location_id == loc.id).order_by(DailyAvg.day.desc()).limit(days).all())
  return [TrendPoint(day=r.day, aqi_avg=r.aqi_avg) for r in reversed(rows)]

@app.get("/aqi/prediction", response_model=list[Prediction])
def prediction(city: str = "Hyderabad", db: Session = Depends(get_db)):
  loc = db.query(Location).filter(Location.city == city).first()
  if not loc: raise HTTPException(404, "City not found")
  recent = (db.query(AQIRecord).filter(AQIRecord.location_id == loc.id).order_by(AQIRecord.timestamp.desc()).limit(12).all())
  base = mean([r.aqi for r in recent]) if recent else 100
  return [
    Prediction(city=city, horizon="Now", predicted_aqi=round(base, 1)),
    Prediction(city=city, horizon="1 Year", predicted_aqi=round(base * 0.95, 1)),
    Prediction(city=city, horizon="5 Years", predicted_aqi=round(base * 1.05, 1)),
  ]

@app.get("/aqi/advisory", response_model=Advisory)
def advisory(city: str = "Hyderabad", db: Session = Depends(get_db)):
  loc = db.query(Location).filter(Location.city == city).first()
  if not loc: raise HTTPException(404, "City not found")
  rec = db.query(AQIRecord).filter(AQIRecord.location_id == loc.id).order_by(AQIRecord.timestamp.desc()).first()
  if not rec: raise HTTPException(404, "No AQI records")
  cat, advice = aqi_category(rec.aqi)
  return Advisory(aqi=rec.aqi, category=cat, advice=advice)