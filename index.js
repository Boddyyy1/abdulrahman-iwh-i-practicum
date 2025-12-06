const express = require('express');
const axios = require('axios');
require('dotenv').config();

const app = express();

// ===== View Engine =====
app.set('view engine', 'pug');
app.set('views', __dirname + '/views'); // ده مهم عشان يلاقي ملفات Pug
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ===== HubSpot Config =====
const HUBSPOT_API_KEY = process.env.HUBSPOT_API_KEY;
const CUSTOM_OBJECT_ID = '2-195499429'; // ضع ID الـ custom object بتاعك
const HUBSPOT_BASE_URL = `https://api.hubapi.com/crm/v3/objects/${CUSTOM_OBJECT_ID}`;

// ===== ROUTE 1: Homepage =====
app.get('/', async (req, res) => {
  try {
    const response = await axios.get(
      `${HUBSPOT_BASE_URL}?properties=name&properties=Pet_id&properties=Pet_age`,
      { headers: { Authorization: `Bearer ${HUBSPOT_API_KEY}` } }
    );

    const data = response.data.results.map(pet => ({
      id: pet.id,
      name: pet.properties.name,
      pet_id: pet.properties.pet_id,
      pet_age: pet.properties.pet_age,
      url: pet.url
    }));

    res.render('homepage', { title: 'Pet Records | HubSpot', data });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).send('Error fetching data from HubSpot');
  }
});

// ===== ROUTE 2: Form Page =====
app.get('/update-cobj', (req, res) => {
  res.render('update', { title: 'Update Custom Object Form | Integrating With HubSpot I Practicum' });
});

// ===== ROUTE 3: Create new Pet =====
app.post('/update-cobj', async (req, res) => {
  const { name, pet_id, pet_age } = req.body;
  const newPet = { properties: { name, pet_id, pet_age } };

  try {
    await axios.post(HUBSPOT_BASE_URL, newPet, {
      headers: { Authorization: `Bearer ${HUBSPOT_API_KEY}` }
    });
    res.redirect('/');
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).send('Error adding new record');
  }
});

// ===== START SERVER =====
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
