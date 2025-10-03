from flask import Flask, render_template, request, send_file, redirect, url_for, flash
from werkzeug.utils import secure_filename
from docx import Document
from docx.shared import Inches
from PIL import Image
import os
import tempfile

app = Flask(__name__)
app.secret_key = 'spbu_secret_key'

# Daftar bagian form dan placeholder di template Word
FORM_SECTIONS = [
    ("Selfie di depan Totem", "<<TOTEM>>"),
    ("Foto saat mengisi buku tamu", "<<BUKU_TAMU>>"),
    ("Foto buku tamu setelah diisi", "<<BUKU_TAMU_SELESAI>>"),
    ("Foto saat menggunakan komputer", "<<KOMPUTER>>"),
    ("Foto selfie di ruangan kantor SPBU", "<<SELFIE_KANTOR>>"),
    ("Foto Jenis Bahan Bakar yang dijual", "<<JENIS_BAHAN_BAKAR>>"),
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
    ("Foto Access Point + Router 1", "<<ACCESS_POINT_ROUTER_1>>"),
    ("Foto Access Point + Router 2", "<<ACCESS_POINT_ROUTER_2>>"),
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
    ("Foto Stock POS vs ATG 1", "<<STOCK_POS_ATG_1>>"),
    ("Foto Stock POS vs ATG 2", "<<STOCK_POS_ATG_2>>"),
    ("Foto ATG console & tank monitoring 1", "<<ATG_MONITORING_1>>"),
    ("Foto ATG console & tank monitoring 2", "<<ATG_MONITORING_2>>"),
    ("Foto tampilan depan konsol ATG 1", "<<ATG_CONSOLE_1>>"),
    ("Foto tampilan depan konsol ATG 2", "<<ATG_CONSOLE_2>>"),
    ("Foto manual dipping 1", "<<MANUAL_DIPPING_1>>"),
    ("Foto manual dipping 2", "<<MANUAL_DIPPING_2>>"),
    ("Foto manual dipping 3", "<<MANUAL_DIPPING_3>>"),
    ("Foto manual dipping 4", "<<MANUAL_DIPPING_4>>"),
    ("Foto manual dipping 5", "<<MANUAL_DIPPING_5>>"),
    ("Foto manual dipping 6", "<<MANUAL_DIPPING_6>>"),
    ("Foto status koneksi internet POS", "<<STATUS_INTERNET_POS>>"),
    ("Foto ping test EDC/Tablet 1", "<<PING_TEST_EDC_1>>"),
    ("Foto ping test EDC/Tablet 2", "<<PING_TEST_EDC_2>>"),
    ("Foto ping test EDC/Tablet 3", "<<PING_TEST_EDC_3>>"),
    ("Foto ping test EDC/Tablet 4", "<<PING_TEST_EDC_4>>"),
    ("Foto ping test EDC/Tablet 5", "<<PING_TEST_EDC_5>>"),
    ("Foto ping test EDC/Tablet 6", "<<PING_TEST_EDC_6>>"),
    ("Foto tampilan depan aplikasi POT di EDC/Tablet 1", "<<POT_EDC_1>>"),
    ("Foto tampilan depan aplikasi POT di EDC/Tablet 2", "<<POT_EDC_2>>"),
    ("Foto tampilan depan aplikasi POT di EDC/Tablet 3", "<<POT_EDC_3>>"),
    ("Foto tampilan depan aplikasi POT di EDC/Tablet 4", "<<POT_EDC_4>>"),
    ("Foto tampilan depan aplikasi POT di EDC/Tablet 5", "<<POT_EDC_5>>"),
    ("Foto tampilan depan aplikasi POT di EDC/Tablet 6", "<<POT_EDC_6>>"),
    ("Foto panel listrik SPBU 1", "<<PANEL_LISTRIK_1>>"),
    ("Foto panel listrik SPBU 2", "<<PANEL_LISTRIK_2>>"),
    ("Foto panel listrik SPBU 3", "<<PANEL_LISTRIK_3>>"),
    ("Foto panel listrik SPBU 4", "<<PANEL_LISTRIK_4>>"),
    ("Foto panel listrik SPBU 5", "<<PANEL_LISTRIK_5>>"),
]

UPLOAD_FOLDER = tempfile.gettempdir()
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER


def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/', methods=['GET', 'POST'])
def index():
    if request.method == 'POST':
        # Simpan file upload
        files = {}
        for label, placeholder in FORM_SECTIONS:
            file = request.files.get(placeholder)
            if file and allowed_file(file.filename):
                filename = secure_filename(file.filename)
                file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
                file.save(file_path)
                files[placeholder] = file_path
            else:
                files[placeholder] = None
        # Simpan template
        template = request.files.get('template')
        if not template or not allowed_file(template.filename) and not template.filename.endswith('.docx'):
            flash('Template Word harus diupload dan berekstensi .docx')
            return redirect(request.url)
        template_path = os.path.join(app.config['UPLOAD_FOLDER'], secure_filename(template.filename))
        template.save(template_path)
        # Proses Word
        output_path = os.path.join(app.config['UPLOAD_FOLDER'], 'Dokumentasi_SPBU_Hasil.docx')
        doc = Document(template_path)
        target_height = Inches(5 / 2.54)  # 5 cm dalam inch
        # Paragraf
        for para in doc.paragraphs:
            for placeholder, img_path in files.items():
                if placeholder in para.text and img_path:
                    para.text = para.text.replace(placeholder, "")
                    try:
                        run = para.add_run()
                        run.add_picture(img_path, height=target_height)
                    except Exception as e:
                        print(f"Gagal menempel gambar {img_path}: {e}")
        # Tabel
        for table in doc.tables:
            for row in table.rows:
                for cell in row.cells:
                    for para in cell.paragraphs:
                        for placeholder, img_path in files.items():
                            if placeholder in para.text and img_path:
                                para.text = para.text.replace(placeholder, "")
                                try:
                                    run = para.add_run()
                                    run.add_picture(img_path, height=target_height)
                                except Exception as e:
                                    print(f"Gagal menempel gambar {img_path}: {e}")
        doc.save(output_path)
        return send_file(output_path, as_attachment=True)
    return render_template('index.html', form_sections=FORM_SECTIONS)

if __name__ == '__main__':
    app.run(debug=True)
