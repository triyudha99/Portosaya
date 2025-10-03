import express from 'express';
import cors from 'cors';
import {
  getAllProvinces,
  getProvinceByCode,
  getProvinceByName,
  getAllRegencies,
  getCityByCode,
  getCityByName,
  getRegenciesOfProvinceCode,
  getAllDistricts,
  getDistrictByCode,
  getDistrictsOfCityCode,
  getAllVillages,
  getVillageByCode,
  getVillagesOfDistrictCode
} from 'indonesia-nodejs';

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());

// API Provinsi
app.get('/api/provinces', async (req, res) => {
  try {
    const provinces = await getAllProvinces();
    res.json({ success: true, data: provinces, total: provinces.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/provinces/:code', async (req, res) => {
  try {
    const code = parseInt(req.params.code);
    const province = await getProvinceByCode(code);
    if (province) {
      res.json({ success: true, data: province });
    } else {
      res.status(404).json({ success: false, error: 'Provinsi tidak ditemukan' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/provinces/search/:name', async (req, res) => {
  try {
    const name = req.params.name;
    const province = await getProvinceByName(name);
    if (province) {
      res.json({ success: true, data: province });
    } else {
      res.status(404).json({ success: false, error: 'Provinsi tidak ditemukan' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// API Kabupaten/Kota
app.get('/api/cities', async (req, res) => {
  try {
    const cities = await getAllRegencies();
    res.json({ success: true, data: cities, total: cities.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/cities/:code', async (req, res) => {
  try {
    const code = parseInt(req.params.code);
    const city = await getCityByCode(code);
    if (city) {
      res.json({ success: true, data: city });
    } else {
      res.status(404).json({ success: false, error: 'Kabupaten/Kota tidak ditemukan' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/cities/search/:name', async (req, res) => {
  try {
    const name = req.params.name;
    const city = await getCityByName(name);
    if (city) {
      res.json({ success: true, data: city });
    } else {
      res.status(404).json({ success: false, error: 'Kabupaten/Kota tidak ditemukan' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/provinces/:code/cities', async (req, res) => {
  try {
    const code = parseInt(req.params.code);
    const cities = await getRegenciesOfProvinceCode(code);
    res.json({ success: true, data: cities, total: cities.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// API Kecamatan
app.get('/api/districts', async (req, res) => {
  try {
    const districts = await getAllDistricts();
    res.json({ success: true, data: districts, total: districts.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/districts/:code', async (req, res) => {
  try {
    const code = parseInt(req.params.code);
    const district = await getDistrictByCode(code);
    if (district) {
      res.json({ success: true, data: district });
    } else {
      res.status(404).json({ success: false, error: 'Kecamatan tidak ditemukan' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/cities/:code/districts', async (req, res) => {
  try {
    const code = parseInt(req.params.code);
    const districts = await getDistrictsOfCityCode(code);
    res.json({ success: true, data: districts, total: districts.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// API Desa/Kelurahan
app.get('/api/villages', async (req, res) => {
  try {
    const villages = await getAllVillages();
    res.json({ success: true, data: villages, total: villages.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/villages/:code', async (req, res) => {
  try {
    const code = parseInt(req.params.code);
    const village = await getVillageByCode(code);
    if (village) {
      res.json({ success: true, data: village });
    } else {
      res.status(404).json({ success: false, error: 'Desa/Kelurahan tidak ditemukan' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/districts/:code/villages', async (req, res) => {
  try {
    const code = parseInt(req.params.code);
    const villages = await getVillagesOfDistrictCode(code);
    res.json({ success: true, data: villages, total: villages.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
  console.log(`📊 API Documentation tersedia di http://localhost:${PORT}`);
  console.log(`🇮🇩 Data Wilayah Indonesia Terlengkap & Terbaru`);
}); 