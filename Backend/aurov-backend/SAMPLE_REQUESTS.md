# Sample API JSON

Base URL: `http://localhost:8080/api`

## Register
POST `/auth/register`
```json
{
  "name": "Hari",
  "email": "hari@example.com",
  "phone": "9876543210",
  "password": "Password@123",
  "address": "Hyderabad"
}
```

## Login
POST `/auth/login`
```json
{
  "email": "admin@aurov.com",
  "password": "Admin@12345"
}
```

## Create Employee
POST `/employees`
```json
{
  "name": "Sales Manager",
  "email": "sm@aurov.com",
  "phone": "9876543211",
  "role": "SALES_MANAGER",
  "department": "Sales",
  "managerId": null,
  "createdBy": 1
}
```

## Create Project
POST `/projects`
```json
{
  "name": "Aurov Green County",
  "description": "Premium plotted venture",
  "location": "Hyderabad",
  "address": "Hyderabad, Telangana",
  "projectType": "PLOT",
  "layoutImageUrl": "https://example.com/layout.jpg",
  "status": "ACTIVE"
}
```

## Create Property
POST `/properties`
```json
{
  "projectId": 1,
  "propertyType": "PLOT",
  "unitNumber": "P-101",
  "area": "200 Sq.Yds",
  "facing": "East",
  "price": 2500000,
  "status": "AVAILABLE",
  "layoutX": 10,
  "layoutY": 20,
  "layoutWidth": 80,
  "layoutHeight": 50,
  "images": "[]"
}
```

## Create Booking
POST `/bookings`
```json
{
  "customerId": 1,
  "projectId": 1,
  "propertyId": 1,
  "bookingAmount": 50000,
  "paymentMode": "RAZORPAY",
  "remarks": "Manual amount from customer",
  "status": "ADMIN_REVIEW"
}
```

## Create Razorpay Order
POST `/payments/create-order`
```json
{
  "bookingId": 1,
  "customerId": 1,
  "amount": 500,
  "customerName": "Hari",
  "customerEmail": "hari@example.com",
  "customerPhone": "9876543210"
}
```

## Verify Payment
POST `/payments/verify`
```json
{
  "razorpay_order_id": "order_xxxxx",
  "razorpay_payment_id": "pay_xxxxx",
  "razorpay_signature": "signature_xxxxx"
}
```

## Create Site Visit
POST `/site-visits`
```json
{
  "customerId": 1,
  "projectId": 1,
  "propertyId": 1,
  "visitDate": "2026-06-30",
  "visitTime": "10:30",
  "remarks": "Customer requested morning slot",
  "status": "PENDING"
}
```

## Create Complaint
POST `/complaints`
```json
{
  "raisedById": 1,
  "assignedToManagerId": 2,
  "title": "Need booking update",
  "description": "Customer asked for booking status",
  "roleSource": "CUSTOMER",
  "status": "OPEN",
  "adminVisible": true,
  "managerVisible": true
}
```

## Create Task
POST `/tasks`
```json
{
  "title": "Follow up booking",
  "description": "Call customer and update status",
  "assignedToId": 2,
  "assignedById": 1,
  "status": "OPEN",
  "priority": "HIGH",
  "dueDate": "2026-07-01"
}
```
