from fastapi import FastAPI, Request, UploadFile, File
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from ultralytics import YOLO
import shutil
import os
from PIL import Image

app = FastAPI()

# Load YOLO trained model
model = YOLO("best.pt")

# Static files
app.mount("/static", StaticFiles(directory="static"), name="static")

# Templates
templates = Jinja2Templates(directory="templates")

# Upload folder
os.makedirs("uploads", exist_ok=True)


# Home page
@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    return templates.TemplateResponse("base.html", {"request": request})


# Login page
@app.get("/login", response_class=HTMLResponse)
async def login(request: Request):
    return templates.TemplateResponse("login.html", {"request": request})


# Sign Up page
@app.get("/signup", response_class=HTMLResponse)
async def signup(request: Request):
    return templates.TemplateResponse("signup.html", {"request": request})


# About page
@app.get("/about", response_class=HTMLResponse)
async def about(request: Request):
    return templates.TemplateResponse("about.html", {"request": request})


# Prediction page
@app.get("/predict", response_class=HTMLResponse)
async def predict_page(request: Request):
    return templates.TemplateResponse("pred.html", {"request": request})


# Upload image
@app.post("/upload/")
async def upload(file: UploadFile = File(...)):
    file_location = f"uploads/{file.filename}"

    with open(file_location, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return {"message": "File uploaded successfully"}


# Disease prediction
@app.post("/predict/")
async def predict_disease(file: UploadFile = File(...)):

    try:

        file_location = f"uploads/{file.filename}"

        # Save uploaded image
        with open(file_location, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # Read image info (and verify it's a valid image)
        image = Image.open(file_location)
        width, height = image.size
        image.close()
        size_kb = round(os.path.getsize(file_location) / 1024, 2)

        # Run YOLO prediction
        results = model.predict(source=file_location, conf=0.25)

        result = results[0]

        # If no disease detected
        if len(result.boxes) == 0:
            disease_name = "Healthy"
            confidence = 0

        else:
            class_id = int(result.boxes.cls[0])
            confidence = float(result.boxes.conf[0])
            disease_name = model.names[class_id]

        # Derive severity + a short description + recommendations (basic defaults)
        if confidence >= 0.85:
            severity = "High"
        elif confidence >= 0.6:
            severity = "Moderate"
        elif confidence > 0:
            severity = "Low"
        else:
            severity = "Healthy"

        description_map = {
            "Healthy": "No visible disease symptoms detected.",
        }
        description = description_map.get(disease_name, "Potential symptoms detected based on the uploaded leaf image.")

        recommendations_map = {
            "Healthy": [
                "Continue regular monitoring of the crop.",
                "Maintain proper irrigation and nutrition.",
                "Remove weeds and keep the field clean.",
            ],
        }
        recommendations = recommendations_map.get(
            disease_name,
            [
                "Remove and destroy heavily infected leaves.",
                "Avoid overhead watering; improve air circulation.",
                "Consult a local agronomist for a suitable fungicide/pesticide plan.",
            ],
        )

        return JSONResponse({
            "status": "success",
            "filename": file.filename,
            "prediction": {
                "disease_name": disease_name,
                "confidence": round(confidence, 2),
                "severity": severity,
                "description": description,
            },
            "image_info": {
                "width": width,
                "height": height,
                "size_kb": size_kb,
            },
            "recommendations": recommendations,
        })

    except Exception as e:

        return JSONResponse(
            status_code=500,
            content={"error": str(e)}
        )