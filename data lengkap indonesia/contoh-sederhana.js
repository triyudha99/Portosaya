// 🇮🇩 Contoh Penggunaan Sederhana - Data Wilayah Indonesia
// File ini berisi contoh-contoh dasar penggunaan library indonesia-nodejs

import { 
  getAllProvinces, 
  getProvinceByCode, 
  getProvinceByName,
  getAllRegencies,
  getCityByCode,
  getCityByName,
  getRegenciesOfProvinceCode
} from 'indonesia-nodejs';

console.log('🇮🇩 CONTOH PENGGUNAAN SEDERHANA');
console.log('================================\n');

// ===== CONTOH 1: MENDAPATKAN SEMUA PROVINSI =====
async function contoh1() {
  console.log('📋 CONTOH 1: Mendapatkan Semua Provinsi');
  console.log('----------------------------------------');
  
  try {
    const provinces = await getAllProvinces();
    console.log(`✅ Berhasil mendapatkan ${provinces.length} provinsi`);
    
    // Tampilkan 5 provinsi pertama
    console.log('\n5 Provinsi pertama:');
    provinces.slice(0, 5).forEach((province, index) => {
      console.log(`${index + 1}. ${province.name} (Kode: ${province.code})`);
    });
    
    console.log(`... dan ${provinces.length - 5} provinsi lainnya\n`);
  } catch (error) {
    console.log(`❌ Error: ${error.message}\n`);
  }
}

// ===== CONTOH 2: MENDAPATKAN PROVINSI BERDASARKAN KODE =====
async function contoh2() {
  console.log('🔍 CONTOH 2: Mendapatkan Provinsi Berdasarkan Kode');
  console.log('--------------------------------------------------');
  
  try {
    // Kode 31 = DKI Jakarta
    const jakarta = await getProvinceByCode(31);
    console.log(`✅ DKI Jakarta: ${jakarta.name} (Kode: ${jakarta.code})\n`);
  } catch (error) {
    console.log(`❌ Error: ${error.message}\n`);
  }
}

// ===== CONTOH 3: MENCARI PROVINSI BERDASARKAN NAMA =====
async function contoh3() {
  console.log('🔎 CONTOH 3: Mencari Provinsi Berdasarkan Nama');
  console.log('-----------------------------------------------');
  
  try {
    // Cari provinsi yang mengandung kata "bali"
    const bali = await getProvinceByName('bali');
    console.log(`✅ Bali: ${bali.name} (Kode: ${bali.code})\n`);
  } catch (error) {
    console.log(`❌ Error: ${error.message}\n`);
  }
}

// ===== CONTOH 4: MENDAPATKAN SEMUA KABUPATEN/KOTA =====
async function contoh4() {
  console.log('🏙️ CONTOH 4: Mendapatkan Semua Kabupaten/Kota');
  console.log('-----------------------------------------------');
  
  try {
    const cities = await getAllRegencies();
    console.log(`✅ Berhasil mendapatkan ${cities.length} kabupaten/kota`);
    
    // Tampilkan 5 kota pertama
    console.log('\n5 Kabupaten/Kota pertama:');
    cities.slice(0, 5).forEach((city, index) => {
      console.log(`${index + 1}. ${city.name} (Kode: ${city.code})`);
    });
    
    console.log(`... dan ${cities.length - 5} kabupaten/kota lainnya\n`);
  } catch (error) {
    console.log(`❌ Error: ${error.message}\n`);
  }
}

// ===== CONTOH 5: MENDAPATKAN KOTA BERDASARKAN KODE =====
async function contoh5() {
  console.log('🏢 CONTOH 5: Mendapatkan Kota Berdasarkan Kode');
  console.log('-----------------------------------------------');
  
  try {
    // Kode 3273 = Kota Bandung
    const bandung = await getCityByCode(3273);
    console.log(`✅ Kota Bandung: ${bandung.name} (Kode: ${bandung.code})`);
    console.log(`   Provinsi: ${bandung.province_code}\n`);
  } catch (error) {
    console.log(`❌ Error: ${error.message}\n`);
  }
}

// ===== CONTOH 6: MENCARI KOTA BERDASARKAN NAMA =====
async function contoh6() {
  console.log('🔍 CONTOH 6: Mencari Kota Berdasarkan Nama');
  console.log('-------------------------------------------');
  
  try {
    // Cari kota yang mengandung kata "surabaya"
    const surabaya = await getCityByName('surabaya');
    console.log(`✅ Kota Surabaya: ${surabaya.name} (Kode: ${surabaya.code})`);
    console.log(`   Provinsi: ${surabaya.province_code}\n`);
  } catch (error) {
    console.log(`❌ Error: ${error.message}\n`);
  }
}

// ===== CONTOH 7: MENDAPATKAN KOTA DI PROVINSI TERTENTU =====
async function contoh7() {
  console.log('🗺️ CONTOH 7: Mendapatkan Kota di Provinsi Tertentu');
  console.log('---------------------------------------------------');
  
  try {
    // Dapatkan semua kota di DKI Jakarta (kode 31)
    const citiesInJakarta = await getRegenciesOfProvinceCode(31);
    console.log(`✅ Kota di DKI Jakarta: ${citiesInJakarta.length} kota`);
    
    console.log('\nDaftar kota di DKI Jakarta:');
    citiesInJakarta.forEach((city, index) => {
      console.log(`${index + 1}. ${city.name} (Kode: ${city.code})`);
    });
    console.log();
  } catch (error) {
    console.log(`❌ Error: ${error.message}\n`);
  }
}

// ===== CONTOH 8: APLIKASI SEDERHANA =====
async function contoh8() {
  console.log('🎯 CONTOH 8: Aplikasi Sederhana - Cari Informasi Wilayah');
  console.log('--------------------------------------------------------');
  
  try {
    // Simulasi aplikasi pencarian
    const searchTerm = 'bandung';
    
    console.log(`🔍 Mencari: "${searchTerm}"`);
    
    // Cari di provinsi
    const province = await getProvinceByName(searchTerm);
    if (province) {
      console.log(`✅ Ditemukan Provinsi: ${province.name}`);
    }
    
    // Cari di kota
    const city = await getCityByName(searchTerm);
    if (city) {
      console.log(`✅ Ditemukan Kota: ${city.name}`);
      
      // Dapatkan provinsi kota tersebut
      const cityProvince = await getProvinceByCode(city.province_code);
      console.log(`   Berada di Provinsi: ${cityProvince.name}`);
    }
    
    console.log();
  } catch (error) {
    console.log(`❌ Error: ${error.message}\n`);
  }
}

// ===== MENJALANKAN SEMUA CONTOH =====
async function jalankanSemuaContoh() {
  await contoh1();
  await contoh2();
  await contoh3();
  await contoh4();
  await contoh5();
  await contoh6();
  await contoh7();
  await contoh8();
  
  console.log('🎉 SEMUA CONTOH SELESAI!');
  console.log('📚 Anda sekarang bisa menggunakan library indonesia-nodejs');
  console.log('🔗 Dokumentasi lengkap: https://github.com/dhank77/indonesia-nodejs.git');
}

// Jalankan semua contoh
jalankanSemuaContoh(); 