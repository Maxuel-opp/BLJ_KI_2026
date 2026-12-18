FROM python:3.13-alpine
WORKDIR /app
COPY server.py .
COPY *.html *.js *.css *.webmanifest app-*.png public/
COPY assets public/assets
COPY medien public/medien
COPY themen public/themen
COPY lernmethoden public/lernmethoden
COPY ABCD-Fortschritt-und-Erfolge public/ABCD-Fortschritt-und-Erfolge
CMD ["python", "server.py"]
