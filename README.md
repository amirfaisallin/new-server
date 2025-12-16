# License Management System

একটি প্রফেশনাল Python সার্ভার এবং Admin Panel যেখানে আপনি User Management এবং License Management করতে পারবেন।

## Features

- ✅ User Management (Create, View)
- ✅ License Management (Create, Block, Delete)
- ✅ Device Activation Tracking
- ✅ Professional Admin Panel with Animations
- ✅ RESTful API
- ✅ Real-time Statistics

## Installation

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Run the server:
```bash
python main.py
```

3. Open your browser and go to:
```
http://localhost:8000
```

## API Endpoints

### Users
- `POST /api/users` - Create a new user
- `GET /api/users` - Get all users

### Licenses
- `POST /api/licenses` - Create a new license
- `GET /api/licenses` - Get all licenses
- `GET /api/licenses/{license_id}` - Get license details with devices
- `PUT /api/licenses/{license_id}/block` - Block a license
- `PUT /api/licenses/{license_id}/unblock` - Unblock a license
- `DELETE /api/licenses/{license_id}` - Delete a license

### Activation
- `POST /api/licenses/activate` - Activate license on a device

### Statistics
- `GET /api/stats` - Get system statistics

## Usage Examples

### Create User
```bash
curl -X POST "http://localhost:8000/api/users" \
  -H "Content-Type: application/json" \
  -d '{"username": "john_doe", "email": "john@example.com"}'
```

### Create License
```bash
curl -X POST "http://localhost:8000/api/licenses" \
  -H "Content-Type: application/json" \
  -d '{"username": "john_doe", "license_key": "ABC123XYZ"}'
```

### Activate License
```bash
curl -X POST "http://localhost:8000/api/licenses/activate" \
  -H "Content-Type: application/json" \
  -d '{"license_key": "ABC123XYZ", "device_id": "device123", "device_name": "My PC"}'
```

## Database

The system uses SQLite database (`license_manager.db`) which will be created automatically on first run.

## Notes

- Each device is counted only once per license, even if activated multiple times
- Different devices will be counted separately
- License keys can be auto-generated or manually provided
- All data is stored in the database and accessible via API

