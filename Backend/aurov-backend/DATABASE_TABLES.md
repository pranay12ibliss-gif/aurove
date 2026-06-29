# Aurov MySQL Tables

Run:

```sql
CREATE DATABASE IF NOT EXISTS aurov_db;
USE aurov_db;
```

JPA `ddl-auto=update` will create these tables automatically:

- `users`: id, name, email, phone, password, role, active, created_at, updated_at
- `employees`: id, employee_code, name, email, phone, role, department, manager_id, active, created_by, user_id, created_at, updated_at
- `customers`: id, name, email, phone, address, user_id, created_at, updated_at
- `projects`: id, name, description, location, address, project_type, layout_image_url, status, created_at, updated_at
- `properties`: id, project_id, property_type, unit_number, area, facing, price, status, floor_number, block_name, layout_x, layout_y, layout_width, layout_height, images, created_at, updated_at
- `bookings`: id, booking_number, customer_id, property_id, project_id, booking_amount, payment_mode, remarks, status, booking_date, created_at, updated_at
- `payments`: id, booking_id, customer_id, amount, currency, status, payment_mode, razorpay_order_id, razorpay_payment_id, razorpay_signature, customer_name, customer_email, customer_phone, created_at, updated_at
- `tasks`: id, title, description, assigned_to, assigned_by, status, priority, due_date, created_at, updated_at
- `notifications`: id, user_id, title, message, type, read_status, created_at, updated_at
- `site_visits`: id, customer_id, project_id, property_id, visit_date, visit_time, status, remarks, created_at, updated_at
- `complaints`: id, raised_by, assigned_to_manager, title, description, role_source, status, admin_visible, manager_visible, created_at, updated_at
- `document_uploads`: id, booking_id, customer_id, file_name, file_url, file_type, uploaded_by, visible_to_customer, allow_view, allow_download, created_at, updated_at
