@echo off
curl -X POST ^
    -H "content-type: application/json" ^
    -d "{\"url\": \"%1\"}" ^
    http://127.0.0.1:3000/shorten