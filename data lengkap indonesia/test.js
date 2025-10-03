import { 
  getAllProvinces, 
  getProvinceByCode, 
  getProvinceByName,
  getAllRegencies,
  getCityByCode,
  getCityByName
} from 'indonesia-nodejs';

// Fungsi untuk testing
async function runTests() {
  console.log('🧪 Testing Library indonesia-nodejs');
  console.log('=====================================\n');

  let testCount = 0;
  let passedTests = 0;

  // Test 1: getAllProvinces
  try {
    testCount++;
    console.log(`Test ${testCount}: getAllProvinces()`);
    const provinces = await getAllProvinces();
    if (provinces && provinces.length > 0) {
      console.log(`✅ PASSED - Ditemukan ${provinces.length} provinsi`);
      passedTests++;
    } else {
      console.log('❌ FAILED - Tidak ada data provinsi');
    }
  } catch (error) {
    console.log(`❌ FAILED - Error: ${error.message}`);
  }

  // Test 2: getProvinceByCode
  try {
    testCount++;
    console.log(`\nTest ${testCount}: getProvinceByCode(31)`);
    const jakarta = await getProvinceByCode(31);
    if (jakarta && jakarta.code === 31) {
      console.log(`✅ PASSED - DKI Jakarta: ${jakarta.name}`);
      passedTests++;
    } else {
      console.log('❌ FAILED - Data DKI Jakarta tidak ditemukan');
    }
  } catch (error) {
    console.log(`❌ FAILED - Error: ${error.message}`);
  }

  // Test 3: getProvinceByName
  try {
    testCount++;
    console.log(`\nTest ${testCount}: getProvinceByName('bali')`);
    const bali = await getProvinceByName('bali');
    if (bali && bali.name.toLowerCase().includes('bali')) {
      console.log(`✅ PASSED - Bali: ${bali.name}`);
      passedTests++;
    } else {
      console.log('❌ FAILED - Data Bali tidak ditemukan');
    }
  } catch (error) {
    console.log(`❌ FAILED - Error: ${error.message}`);
  }

  // Test 4: getAllRegencies
  try {
    testCount++;
    console.log(`\nTest ${testCount}: getAllRegencies()`);
    const cities = await getAllRegencies();
    if (cities && cities.length > 0) {
      console.log(`✅ PASSED - Ditemukan ${cities.length} kabupaten/kota`);
      passedTests++;
    } else {
      console.log('❌ FAILED - Tidak ada data kabupaten/kota');
    }
  } catch (error) {
    console.log(`❌ FAILED - Error: ${error.message}`);
  }

  // Test 5: getCityByCode
  try {
    testCount++;
    console.log(`\nTest ${testCount}: getCityByCode(3273)`);
    const bandung = await getCityByCode(3273);
    if (bandung && bandung.code === 3273) {
      console.log(`✅ PASSED - Kota Bandung: ${bandung.name}`);
      passedTests++;
    } else {
      console.log('❌ FAILED - Data Kota Bandung tidak ditemukan');
    }
  } catch (error) {
    console.log(`❌ FAILED - Error: ${error.message}`);
  }

  // Test 6: getCityByName
  try {
    testCount++;
    console.log(`\nTest ${testCount}: getCityByName('surabaya')`);
    const surabaya = await getCityByName('surabaya');
    if (surabaya && surabaya.name.toLowerCase().includes('surabaya')) {
      console.log(`✅ PASSED - Kota Surabaya: ${surabaya.name}`);
      passedTests++;
    } else {
      console.log('❌ FAILED - Data Kota Surabaya tidak ditemukan');
    }
  } catch (error) {
    console.log(`❌ FAILED - Error: ${error.message}`);
  }

  // Hasil akhir
  console.log('\n' + '='.repeat(50));
  console.log('📊 HASIL TESTING');
  console.log('='.repeat(50));
  console.log(`Total Tests: ${testCount}`);
  console.log(`Passed: ${passedTests}`);
  console.log(`Failed: ${testCount - passedTests}`);
  console.log(`Success Rate: ${((passedTests / testCount) * 100).toFixed(1)}%`);

  if (passedTests === testCount) {
    console.log('\n🎉 SEMUA TEST BERHASIL! Library berfungsi dengan baik.');
  } else {
    console.log('\n⚠️  Ada beberapa test yang gagal. Periksa instalasi library.');
  }
}

// Menjalankan tests
runTests(); 