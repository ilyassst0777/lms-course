@echo off
chcp 65001 >nul
rem Usage: run.bat postgres   or   run.bat mongo
set M2=%USERPROFILE%\.m2\repository\org
set CP=target\classes;%M2%\postgresql\postgresql\42.7.3\postgresql-42.7.3.jar;%M2%\checkerframework\checker-qual\3.42.0\checker-qual-3.42.0.jar;%M2%\mongodb\mongodb-driver-sync\5.1.0\mongodb-driver-sync-5.1.0.jar;%M2%\mongodb\bson\5.1.0\bson-5.1.0.jar;%M2%\mongodb\mongodb-driver-core\5.1.0\mongodb-driver-core-5.1.0.jar;%M2%\mongodb\bson-record-codec\5.1.0\bson-record-codec-5.1.0.jar
"C:\Program Files\Java\jdk-17\bin\javac.exe" -encoding UTF-8 -cp "%CP%" -d target\classes src\main\java\lms\*.java
"C:\Program Files\Java\jdk-17\bin\java.exe" -Duser.language=en -cp "%CP%" lms.Main %1