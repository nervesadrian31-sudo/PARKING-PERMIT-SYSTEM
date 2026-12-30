# Valley High Academy Motorcycle Parking Backend

ASP.NET Core 8 Web API + MySQL backend for the React frontend.

## 1. Requirements
- .NET 8 SDK
- MySQL Server (or MySQL Workbench)
- Visual Studio 2022 or VS Code (optional)

Check installation:
```bash
dotnet --version
```

## 2. Configure MySQL
Create the database:
```sql
CREATE DATABASE valley_high_parking;
```
Edit `appsettings.json` and replace `YOUR_MYSQL_PASSWORD` with your local MySQL password.
Change the JWT key to a long random secret. Do not commit real passwords or API keys to GitHub.

## 3. Install and run
Open a terminal in this project folder:
```bash
dotnet restore
dotnet tool install --global dotnet-ef
dotnet ef migrations add InitialCreate
dotnet ef database update
dotnet run
```
Open the Swagger URL printed by the terminal, usually `https://localhost:xxxx/swagger`.

## 4. Create the first admin
Registration endpoint intentionally creates Student accounts only. Create an account using `/api/auth/register`, then promote that account to Admin directly in MySQL for initial setup:

```sql
UPDATE Users SET Role = 'Admin' WHERE Email = 'your-admin-email@example.com';
```
Only do this for the school administrator account. Never expose public admin registration.

## 5. React API usage
Example:
```ts
const response = await fetch("https://localhost:7001/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email, password })
});
const data = await response.json();
// Save data.token using your app's secure session strategy.
```

For protected endpoints:
```ts
fetch("https://localhost:7001/api/registrations/mine", {
  headers: { Authorization: `Bearer ${token}` }
});
```
Use the actual API URL shown by `dotnet run`; the port may be different.

## 6. Main endpoints

### Public
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/health`

### Student (Bearer token, Student role)
- `POST /api/registrations`
- `GET /api/registrations/mine`
- `POST /api/documents/{registrationId}/upload` (multipart/form-data: `file`, `documentType`)
- `GET /api/payments/mine`
- `GET /api/permits/mine`

### Admin (Bearer token, Admin role)
- `GET /api/admin/dashboard`
- `GET /api/admin/students`
- `GET /api/registrations?status=Pending`
- `PUT /api/registrations/{id}/review`
- `GET /api/documents`
- `PUT /api/documents/{id}/review`
- `POST /api/payments`
- `GET /api/payments?status=Pending`
- `PUT /api/payments/{id}/verify`
- `POST /api/permits`
- `GET /api/permits`
- `PUT /api/permits/{id}/status`
- `POST /api/admin/sms`
- `GET /api/admin/notifications`
- `GET /api/admin/settings`
- `PUT /api/admin/settings`

Review JSON examples:
```json
{ "status": "Approved", "remarks": "Requirements verified." }
```
```json
{ "registrationId": 1, "amount": 500, "paymentReference": "OFFICE-001", "remarks": "Paid at school office." }
```

## 7. Important notes before deployment
- `LoggingSmsService` is a development placeholder. It logs SMS content; it does NOT send real SMS. Connect your chosen SMS provider using its official API and keep its API key in environment variables or a secret store.
- File uploads are stored in the local `uploads` folder. For production, add file-size limits, malware scanning, authorization-protected file downloads, backups, and private object storage. Do not serve sensitive student documents publicly.
- Add school-approved validation, retention rules, audit logs, rate limiting, HTTPS, backups, and proper secret management before real student data is used.
- This starter records payments made at the school office. It does not process online payments.
- Registration approval and payment verification are separate. Issue a permit only after the school confirms all required conditions.
