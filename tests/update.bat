@echo off
curl -X PUT ^
    -H "content-type: application/json" ^
    -d "{\"url\": \"%2\"}" ^
    http://127.0.0.1:3000/shorten/%1