/* Apps Script-এ এক-আইডি/ডিভাইস যাচাইয়ের জন্য অতিরিক্ত চেক (ঐচ্ছিক) */
const ALLOWED_DEVICE_ID = 'PUT_YOUR_AUTHORIZED_DEVICE_ID_HERE';

function isAuthorizedRequest(token, deviceId) {
  if (!isAuthorized(token)) return false;
  if (!ALLOWED_DEVICE_ID || ALLOWED_DEVICE_ID === 'PUT_YOUR_AUTHORIZED_DEVICE_ID_HERE') {
    return true;
  }
  return String(deviceId || '').trim() === ALLOWED_DEVICE_ID;
}