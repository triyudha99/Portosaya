using System;

namespace CalculatorApp
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("=== APLIKASI KALKULATOR SEDERHANA ===");
            Console.WriteLine();

            bool lanjutkan = true;
            
            while (lanjutkan)
            {
                try
                {
                    // Menampilkan menu operasi
                    TampilkanMenu();
                    
                    // Meminta pilihan operasi dari pengguna
                    int pilihan = AmbilPilihanOperasi();
                    
                    // Meminta input dua angka
                    double angka1 = AmbilInputAngka("Masukkan angka pertama: ");
                    double angka2 = AmbilInputAngka("Masukkan angka kedua: ");
                    
                    // Melakukan perhitungan dan menampilkan hasil
                    double hasil = LakukanPerhitungan(pilihan, angka1, angka2);
                    TampilkanHasil(pilihan, angka1, angka2, hasil);
                    
                    // Menanyakan apakah ingin melanjutkan
                    lanjutkan = TanyaLanjutkan();
                }
                catch (Exception ex)
                {
                    Console.WriteLine($"\n❌ Error: {ex.Message}");
                    Console.WriteLine("Silakan coba lagi.\n");
                }
            }
            
            Console.WriteLine("\nTerima kasih telah menggunakan aplikasi kalkulator!");
            Console.WriteLine("Tekan tombol apa saja untuk keluar...");
            Console.ReadKey();
        }
        
        /// <summary>
        /// Menampilkan menu operasi yang tersedia
        /// </summary>
        static void TampilkanMenu()
        {
            Console.WriteLine("Pilih operasi yang ingin dilakukan:");
            Console.WriteLine("1. Penjumlahan (+)");
            Console.WriteLine("2. Pengurangan (-)");
            Console.WriteLine("3. Perkalian (×)");
            Console.WriteLine("4. Pembagian (÷)");
            Console.WriteLine();
        }
        
        /// <summary>
        /// Mengambil pilihan operasi dari pengguna dengan validasi
        /// </summary>
        /// <returns>Nomor pilihan operasi (1-4)</returns>
        static int AmbilPilihanOperasi()
        {
            int pilihan;
            do
            {
                Console.Write("Masukkan pilihan (1-4): ");
                if (int.TryParse(Console.ReadLine(), out pilihan) && pilihan >= 1 && pilihan <= 4)
                {
                    return pilihan;
                }
                Console.WriteLine("❌ Pilihan tidak valid! Masukkan angka 1-4.");
            } while (true);
        }
        
        /// <summary>
        /// Mengambil input angka dari pengguna dengan validasi
        /// </summary>
        /// <param name="pesan">Pesan yang ditampilkan untuk meminta input</param>
        /// <returns>Angka yang dimasukkan pengguna</returns>
        static double AmbilInputAngka(string pesan)
        {
            double angka;
            do
            {
                Console.Write(pesan);
                if (double.TryParse(Console.ReadLine(), out angka))
                {
                    return angka;
                }
                Console.WriteLine("❌ Input tidak valid! Masukkan angka yang benar.");
            } while (true);
        }
        
        /// <summary>
        /// Melakukan perhitungan berdasarkan operasi yang dipilih
        /// </summary>
        /// <param name="pilihan">Pilihan operasi (1-4)</param>
        /// <param name="angka1">Angka pertama</param>
        /// <param name="angka2">Angka kedua</param>
        /// <returns>Hasil perhitungan</returns>
        static double LakukanPerhitungan(int pilihan, double angka1, double angka2)
        {
            return pilihan switch
            {
                1 => angka1 + angka2,     // Penjumlahan
                2 => angka1 - angka2,     // Pengurangan
                3 => angka1 * angka2,     // Perkalian
                4 => angka2 == 0 ? throw new DivideByZeroException("Tidak dapat membagi dengan nol!") : angka1 / angka2, // Pembagian
                _ => throw new ArgumentException("Pilihan operasi tidak valid!")
            };
        }
        
        /// <summary>
        /// Menampilkan hasil perhitungan dengan format yang rapi
        /// </summary>
        /// <param name="pilihan">Pilihan operasi (1-4)</param>
        /// <param name="angka1">Angka pertama</param>
        /// <param name="angka2">Angka kedua</param>
        /// <param name="hasil">Hasil perhitungan</param>
        static void TampilkanHasil(int pilihan, double angka1, double angka2, double hasil)
        {
            string operatorSymbol = pilihan switch
            {
                1 => "+",
                2 => "-",
                3 => "×",
                4 => "÷",
                _ => "?"
            };
            
            Console.WriteLine();
            Console.WriteLine("=== HASIL PERHITUNGAN ===");
            Console.WriteLine($"{angka1} {operatorSymbol} {angka2} = {hasil}");
            Console.WriteLine();
        }
        
        /// <summary>
        /// Menanyakan apakah pengguna ingin melanjutkan perhitungan
        /// </summary>
        /// <returns>True jika ingin melanjutkan, False jika ingin berhenti</returns>
        static bool TanyaLanjutkan()
        {
            Console.Write("Apakah Anda ingin melakukan perhitungan lagi? (y/n): ");
            string? jawaban = Console.ReadLine()?.ToLower().Trim();
            return jawaban == "y" || jawaban == "ya" || jawaban == "yes";
        }
    }
}
