# Aurov Backend

## MySQL
```sql
CREATE DATABASE aurov_db;
USE aurov_db;
```

## Run
```powershell
cd Backend/aurov-backend
mvn clean install
mvn spring-boot:run
```

Swagger: http://localhost:8080/swagger-ui/index.html

Set env variables for production mail/payment:
```powershell
$env:MAIL_USERNAME="yourgmail@gmail.com"
$env:MAIL_PASSWORD="gmail-app-password"
$env:RAZORPAY_KEY_ID="rzp_test_xxxxx"
$env:RAZORPAY_KEY_SECRET="xxxxx"
```
