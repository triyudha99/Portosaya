import tkinter as tk
from tkinter import filedialog, messagebox
from docx import Document
from docx.shared import Inches
from PIL import Image
import os

# Daftar bagian form dan placeholder di template Word
FORM_SECTIONS = [
    ("Selfie di depan Totem", "<<TOTEM>>"),
    ("Foto saat mengisi buku tamu", "<<BUKU_TAMU>>"),
    ("Foto buku tamu setelah diisi", "<<BUKU_TAMU_SELESAI>>"),
    ("Foto tangki pendam (1)", "<<TANGKI_PENDAM_1>>"),
    ("Foto tangki pendam (2)", "<<TANGKI_PENDAM_2>>"),
    ("Foto tangki pendam (3)", "<<TANGKI_PENDAM_3>>"),
    ("Foto tangki pendam (4)", "<<TANGKI_PENDAM_4>>"),
    ("Foto pulau pompa (1)", "<<PULAU_POMPA_1>>"),
    ("Foto pulau pompa (2)", "<<PULAU_POMPA_2>>"),
    ("Foto pulau pompa (3)", "<<PULAU_POMPA_3>>"),
    ("Foto pulau pompa (4)", "<<PULAU_POMPA_4>>"),
    ("Foto perangkat komputer POS", "<<PERANGKAT_POS>>"),
    ("Foto konsol ATG", "<<KONSOL_ATG>>"),
    ("Foto tampilan depan ITL Enabler", "<<ITL_ENABLER>>"),
    ("Foto Distribution Module", "<<DISTRIBUTION_MODULE>>"),
    ("Foto Access Point + Router", "<<ACCESS_POINT_ROUTER>>"),
    ("Foto switch hub", "<<SWITCH_HUB>>"),
    ("Foto UPS", "<<UPS>>"),
    ("Foto kabel LAN Router – Switch Hub", "<<KABEL_ROUTER_SWITCH>>"),
    ("Foto kabel LAN Switch Hub - Access Point", "<<KABEL_SWITCH_AP>>"),
    ("Foto kabel LAN Switch Hub - PC", "<<KABEL_SWITCH_PC>>"),
    ("Foto kapasitas RAM", "<<RAM>>"),
    ("Foto Drive C", "<<DRIVE_C>>"),
    ("Foto Drive D", "<<DRIVE_D>>"),
    ("Foto Drive E", "<<DRIVE_E>>"),
    ("Foto Windows version", "<<WIN_VERSION>>"),
    ("Foto POS SPBU version", "<<POS_VERSION>>"),
    ("Foto POS Printer Server version", "<<PRINTER_SERVER_VERSION>>"),
    ("Foto Export Data Ke Server Buffer", "<<EXPORT_DATA>>"),
    ("Foto Sales POS vs Dashboard", "<<SALES_POS_DASHBOARD>>"),
    ("Foto Stock POS vs ATG", "<<STOCK_POS_ATG>>"),
    ("Foto ATG console & tank monitoring", "<<ATG_MONITORING>>"),
    ("Foto tampilan depan konsol ATG", "<<ATG_CONSOLE>>"),
    ("Foto manual dipping", "<<MANUAL_DIPPING>>"),
    ("Foto status koneksi internet POS", "<<STATUS_INTERNET_POS>>"),
    ("Foto ping test EDC/Tablet", "<<PING_TEST_EDC>>"),
    ("Foto tampilan depan aplikasi POT di EDC/Tablet", "<<POT_EDC>>"),
    ("Foto panel listrik SPBU", "<<PANEL_LISTRIK>>"),
]


class SPBUApp:
    def __init__(self, root):
        self.root = root
        self.root.title("Dokumentasi Audit SPBU")
        self.selected_files = {section[1]: None for section in FORM_SECTIONS}
        self.create_widgets()

    def create_widgets(self):
        row = 0
        for label, placeholder in FORM_SECTIONS:
            tk.Label(self.root, text=label).grid(row=row, column=0, sticky='w', padx=5, pady=5)
            btn = tk.Button(self.root, text="Pilih Foto", command=lambda p=placeholder: self.select_file(p))
            btn.grid(row=row, column=1, padx=5, pady=5)
            row += 1
        self.generate_btn = tk.Button(self.root, text="Generate Word", command=self.generate_word)
        self.generate_btn.grid(row=row, column=0, columnspan=2, pady=10)

    def select_file(self, placeholder):
        file_path = filedialog.askopenfilename(filetypes=[("Image Files", "*.jpg;*.jpeg;*.png")])
        if file_path:
            self.selected_files[placeholder] = file_path

    def generate_word(self):
        template_path = filedialog.askopenfilename(title="Pilih Template Word", filetypes=[("Word Documents", "*.docx")])
        if not template_path:
            return
        doc = Document(template_path)
        # Ganti placeholder di paragraf
        for para in doc.paragraphs:
            for placeholder, img_path in self.selected_files.items():
                if placeholder in para.text and img_path:
                    para.text = para.text.replace(placeholder, "")
                    img = Image.open(img_path)
                    img.thumbnail((400, 300))
                    temp_img = os.path.join(os.path.dirname(img_path), f"temp_{os.path.basename(img_path)}")
                    img.save(temp_img)
                    run = para.add_run()
                    run.add_picture(temp_img, width=Inches(3.5))
                    os.remove(temp_img)
        # Ganti placeholder di dalam tabel
        for table in doc.tables:
            for row in table.rows:
                for cell in row.cells:
                    for para in cell.paragraphs:
                        for placeholder, img_path in self.selected_files.items():
                            if placeholder in para.text and img_path:
                                para.text = para.text.replace(placeholder, "")
                                img = Image.open(img_path)
                                img.thumbnail((400, 300))
                                temp_img = os.path.join(os.path.dirname(img_path), f"temp_{os.path.basename(img_path)}")
                                img.save(temp_img)
                                run = para.add_run()
                                run.add_picture(temp_img, width=Inches(3.5))
                                os.remove(temp_img)
        save_path = filedialog.asksaveasfilename(defaultextension=".docx", filetypes=[("Word Documents", "*.docx")], title="Simpan Dokumen Hasil")
        if save_path:
            doc.save(save_path)
            messagebox.showinfo("Sukses", f"Dokumen berhasil disimpan di:\n{save_path}")

if __name__ == "__main__":
    root = tk.Tk()
    app = SPBUApp(root)
    root.mainloop()
