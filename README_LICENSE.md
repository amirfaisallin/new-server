# License Management - Main Script Integration

## Overview
এই main script আপনার transaction panel script এর সাথে license verification system integrate করে।

## License Key
**License Key: LIMIT123**

## Features

### 1. License Verification
- Script শুরু হওয়ার আগে license verify করে
- License blocked থাকলে script কাজ করবে না
- License active থাকলে script normal ভাবে কাজ করবে

### 2. Device Management
- প্রতিটি device এর জন্য unique device ID generate করে
- Device limit check করে
- Device limit exceed করলে automatically license block হয়ে যাবে

### 3. Periodic Checking
- প্রতি 60 সেকেন্ডে license status check করে
- License block হলে real-time এ script disable হয়ে যাবে

## Installation

### Step 1: Server URL Update
`main_script.js` file এ আপনার server URL update করুন:

```javascript
const API_BASE_URL = "http://localhost:8000"; // আপনার server URL
```

### Step 2: Script Include
আপনার HTML page এ script include করুন:

```html
<script src="main_script.js"></script>
```

অথবা inline script হিসেবে:

```html
<script>
  // main_script.js এর content এখানে paste করুন
</script>
```

## Usage

### License Key Configuration
Script এর শুরুতে license key set করা আছে:

```javascript
const LICENSE_KEY = "LIMIT123";
```

### License Check Behavior

1. **License Active**: Script normal ভাবে কাজ করবে
2. **License Blocked**: 
   - Full screen error message দেখাবে
   - Script এর সব functionality disable হয়ে যাবে
   - Transaction panel open হবে না

3. **Device Limit Exceeded**:
   - License automatically block হয়ে যাবে
   - Error message দেখাবে
   - Script disable হয়ে যাবে

4. **Network Error**:
   - Warning message দেখাবে (non-blocking)
   - Script offline mode এ চলতে থাকবে

## API Endpoints Used

1. **Activate License**: `POST /api/licenses/activate`
   - License activate করে এবং device register করে

2. **Get Licenses**: `GET /api/licenses`
   - সব licenses এর list পায়
   - License status check করে

## Error Messages

- **"License is blocked"**: License manually block করা হয়েছে
- **"License not found"**: License key database এ নেই
- **"Device limit exceeded"**: Maximum device limit cross করেছে
- **"License is not active"**: License inactive আছে

## Security Features

1. **Device Fingerprinting**: Unique device ID generate করে
2. **Periodic Verification**: Regular interval এ license check করে
3. **Real-time Blocking**: License block হলে immediately disable করে

## Customization

### Check Interval Change
```javascript
const CHECK_INTERVAL = 60000; // milliseconds (60 seconds)
```

### Offline Mode Behavior
Network error হলে script continue করবে কিনা control করতে:

```javascript
// main_script.js এর checkLicense function এ
catch (error) {
  // Change this to return false if you want to block on network error
  return true; // Currently allows offline mode
}
```

## Testing

1. **Valid License Test**:
   - Admin panel থেকে "LIMIT123" license create করুন
   - Script run করুন - কাজ করবে

2. **Block License Test**:
   - Admin panel থেকে license block করুন
   - Script refresh করুন - error দেখাবে

3. **Device Limit Test**:
   - License create করুন device_limit=1 দিয়ে
   - 2টি device এ activate করুন
   - 2nd device এ automatically block হবে

## Notes

- License key hardcoded আছে script এ
- Device ID localStorage এ save হয়
- Network error হলে offline mode এ চলবে (configurable)
- Periodic check background এ চলতে থাকবে

## Support

License related কোনো সমস্যা হলে:
1. Admin panel check করুন
2. License status verify করুন
3. Device count check করুন
4. Server logs check করুন

