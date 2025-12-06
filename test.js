// test-hubspot.js
const axios = require('axios'); // لازم تثبت axios: npm install axios
require('dotenv').config();

// قراءة التوكن من .env
const TOKEN = process.env.HUBSPOT_API_KEY;

// تأكد إن التوكن موجود
if (!TOKEN) {
  console.error('❌ Private App Token not found. Check your .env file.');
  process.exit(1);
}

// الرابط للكائن المخصص Pet
const OBJECT_ID = '2-195499429'; // الـ custom object ID
const PROPERTIES = ['name', 'Pet_id', 'Pet_age']; // البروبيرتيز اللي عايزين نجيبها
const URL = `https://api.hubapi.com/crm/v3/objects/${OBJECT_ID}?properties=${PROPERTIES.join('&properties=')}`;

async function fetchPetData() {
  try {
    const response = await axios.get(URL, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('✅ HubSpot Custom Object Data:');
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    if (error.response) {
      console.error('❌ Status:', error.response.status);
      console.error('❌ Data:', error.response.data);
    } else {
      console.error('❌ Error:', error.message);
    }
  }
}

// شغل الدالة
fetchPetData();
