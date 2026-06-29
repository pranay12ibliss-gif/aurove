Aurov Real Estate updated changes

1. LoginScreen updated
- Removed top Customer/Employee/Operations portal cards.
- Removed selected customer login card clutter.
- Single email/password login button now routes based on backend role.
- Added Customer Sign Up screen in the same login UI.
- Added Forgot Password help screen.
- Customer register success shows success alert and returns to Sign In.

2. Customer profile updates
- Customer Profile uses backend/auth registered name and email.
- Personal Details save updates backend customers table when customerId is available.
- Details are also saved to AUROV_USER/AppContext so profile updates immediately.

3. Backend updates
- Login response now returns customerId, employeeId, employeeCode.
- customers table extended for personal details: alternatePhone, dob, gender, occupation, city, state, pincode, idProof, emergencyContact, avatar.
- Added leave_requests table with APIs under /api/leaves.
- Leave request notifications go to Admin/Operations, HR, and manager when assigned.
- Issue/complaint notifications now notify admin/operations, manager, and the employee who raised the issue.
- Added /api/uploads multipart file upload and /uploads/** static serving for images/files.

4. Frontend API updates
- Added src/api/leaveApi.js.
- Added src/api/uploadApi.js.
- Operations venture image picker uploads images to backend first, so uploaded images can be visible to other devices using URL.
- Wishlist image reader now supports image arrays and JSON string image arrays.

5. Operations navigation
- Bottom navigation More now opens OperationsProfile instead of CoordinationHub.
- Added OperationsNotifications screen and route.

Run backend:
cd Backend/aurov-backend
mvn clean install
mvn spring-boot:run

Run frontend:
npm install
npx expo start

Default admin:
admin@aurov.com
Admin@12345
