import fitz

from rest_framework.views import APIView
from rest_framework.response import Response

from .gemini_service import analyze_resume


class ResumeUploadView(APIView):

    def post(self, request):

        try:

            uploaded_file = request.FILES["resume"]

            pdf = fitz.open(
                stream=uploaded_file.read(),
                filetype="pdf"
            )

            text = ""

            for page in pdf:
                text += page.get_text()

            analysis = analyze_resume(text)

            print("ANALYSIS =", analysis)

            return Response({
                "success": True,
                "analysis": analysis
            })

        except Exception as e:

            return Response({
                "success": False,
                "error": str(e)
            }, status=500)