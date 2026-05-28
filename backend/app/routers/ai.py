from fastapi import APIRouter, UploadFile, File, HTTPException
from app.models.schemas import ChatRequest, ChatResponse
from app.services.gemini_service import analyze_crop_image, chat_with_gemini
from app.utils.mock_data import get_mock_disease, get_mock_chat_response

router = APIRouter()


@router.post("/analyze-crop")
async def analyze_crop(file: UploadFile = File(...)):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")

    image_bytes = await file.read()
    if len(image_bytes) > 10 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="Image too large (max 10MB)")

    result = await analyze_crop_image(image_bytes, file.content_type)
    if result:
        return result

    return get_mock_disease()


@router.post("/chatbot", response_model=ChatResponse)
async def chatbot(request: ChatRequest):
    result = await chat_with_gemini(request.message, request.language)
    if result:
        return ChatResponse(**result)

    mock = get_mock_chat_response(request.message)
    return ChatResponse(**mock)
