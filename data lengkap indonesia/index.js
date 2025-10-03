import { 
  getAllProvinces, 
  getProvinceByCode, 
  getProvinceByName,
  getAllRegencies,
  getCityByCode,
  getCityByName,
  getRegenciesOfProvinceCode,
  getRegenciesOfProvinceName,
  getAllDistricts,
  getDistrictByCode,
  getDistrictByName,
  getDistrictsOfCityCode,
  getDistrictsOfCityName,
  getAllVillages,
  getVillageByCode,
  getVillageByName,
  getVillagesOfDistrictCode,
  getVillagesOfDistrictName
} from 'indonesia-nodejs';

// Fungsi untuk menampilkan data dengan format yang rapi
function displayData(title, data) {
  console.log(`\n${'='.repeat(50)}`);
  console.log(`📋 ${title}`);
  console.log(`${'='.repeat(50)}`);
  
  if (Array.isArray(data)) {
    console.log(`Total: ${data.length} data`);
    data.slice(0, 5).forEach((item, index) => {
      console.log(`${index + 1}. ${JSON.stringify(item, null, 2)}`);
    });
    if (data.length > 5) {
      console.log(`... dan ${data.length - 5} data lainnya`);
    }
  } else {
    console.log(JSON.stringify(data, null, 2));
  }
}

// Fungsi utama untuk demo semua fitur
async function main() {
  try {
    console.log('🇮🇩 Data Wilayah Indonesia Terlengkap & Terbaru');
    console.log('🚀 Demo Penggunaan Library indonesia-nodejs\n');

    // ===== DEMO PROVINSI =====
    console.log('🏛️  MENGAMBIL DATA PROVINSI');
    
    // Mendapatkan semua provinsi
    const provinces = await getAllProvinces();
    displayData('Semua Provinsi di Indonesia', provinces);

    // Mendapatkan provinsi berdasarkan kode
    const jakarta = await getProvinceByCode(31);
    displayData('Provinsi DKI Jakarta (Kode: 31)', jakarta);

    // Mendapatkan provinsi berdasarkan nama
    const bali = await getProvinceByName('bali');
    displayData('Provinsi Bali (Pencarian berdasarkan nama)', bali);

    // ===== DEMO KABUPATEN/KOTA =====
    console.log('\n🏙️  MENGAMBIL DATA KABUPATEN/KOTA');
    
    // Mendapatkan semua kabupaten/kota
    const cities = await getAllRegencies();
    displayData('Semua Kabupaten/Kota di Indonesia', cities);

    // Mendapatkan kabupaten/kota berdasarkan kode
    const bandung = await getCityByCode(3273);
    displayData('Kota Bandung (Kode: 3273)', bandung);

    // Mendapatkan kabupaten/kota berdasarkan nama
    const surabaya = await getCityByName('surabaya');
    displayData('Kota Surabaya (Pencarian berdasarkan nama)', surabaya);

    // Mendapatkan semua kabupaten/kota di provinsi tertentu
    const citiesInJakarta = await getRegenciesOfProvinceCode(31);
    displayData('Semua Kabupaten/Kota di DKI Jakarta', citiesInJakarta);

    const citiesInJogja = await getRegenciesOfProvinceName('yogyakarta');
    displayData('Semua Kabupaten/Kota di Yogyakarta', citiesInJogja);

    // ===== DEMO KECAMATAN =====
    console.log('\n🏘️  MENGAMBIL DATA KECAMATAN');
    
    // Mendapatkan semua kecamatan
    const districts = await getAllDistricts();
    displayData('Semua Kecamatan di Indonesia', districts);

    // Mendapatkan kecamatan berdasarkan kode
    const kecamatan = await getDistrictByCode(327301);
    displayData('Kecamatan Bandung Wetan (Kode: 327301)', kecamatan);

    // Mendapatkan kecamatan berdasarkan nama
    const cilandak = await getDistrictByName('cilandak');
    displayData('Kecamatan Cilandak (Pencarian berdasarkan nama)', cilandak);

    // Mendapatkan semua kecamatan di kota tertentu
    const districtsInBandung = await getDistrictsOfCityCode(3273);
    displayData('Semua Kecamatan di Kota Bandung', districtsInBandung);

    const districtsInSurabaya = await getDistrictsOfCityName('surabaya');
    displayData('Semua Kecamatan di Kota Surabaya', districtsInSurabaya);

    // ===== DEMO DESA/KELURAHAN =====
    console.log('\n🏡 MENGAMBIL DATA DESA/KELURAHAN');
    
    // Mendapatkan semua desa/kelurahan
    const villages = await getAllVillages();
    displayData('Semua Desa/Kelurahan di Indonesia', villages);

    // Mendapatkan desa/kelurahan berdasarkan kode
    const kelurahan = await getVillageByCode(3273011001);
    displayData('Kelurahan Citarum (Kode: 3273011001)', kelurahan);

    // Mendapatkan desa/kelurahan berdasarkan nama
    const pondokIndah = await getVillageByName('pondok indah');
    displayData('Kelurahan Pondok Indah (Pencarian berdasarkan nama)', pondokIndah);

    // Mendapatkan semua desa/kelurahan di kecamatan tertentu
    const villagesInDistrict = await getVillagesOfDistrictCode(327301);
    displayData('Semua Desa/Kelurahan di Kecamatan Bandung Wetan', villagesInDistrict);

    const villagesInCilandak = await getVillagesOfDistrictName('cilandak');
    displayData('Semua Desa/Kelurahan di Kecamatan Cilandak', villagesInCilandak);

    console.log('\n✅ Demo selesai! Semua data berhasil diambil.');
    console.log('📊 Library ini menyediakan data terlengkap wilayah Indonesia');
    console.log('🔗 Sumber: https://github.com/dhank77/indonesia-nodejs.git');

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('💡 Pastikan library indonesia-nodejs sudah terinstall dengan benar');
  }
}

// Menjalankan fungsi utama
main(); 