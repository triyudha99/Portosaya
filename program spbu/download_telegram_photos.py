from telethon.sync import TelegramClient
import os
from datetime import time, datetime, timedelta

# Ganti dengan API ID dan API HASH Anda
api_id = 29061875  # <-- ganti dengan api_id Anda
api_hash = '0adedefa1c2bfacd1bd709d383b97b30'  # <-- ganti dengan api_hash Anda

# Ganti dengan username atau ID group/channel (bisa juga link t.me/xxx)
chat_username = '@Rikkyrasyid'  # contoh: 'mygroup' atau -1001234567890

# Folder tujuan download
download_folder = 'downloaded_photos'
os.makedirs(download_folder, exist_ok=True)

with TelegramClient('anon', api_id, api_hash) as client:
    # Ganti jam di sini sesuai kebutuhan
    allowed_start = time(19, 10)   # contoh: jam 08:00
    allowed_end = time(19, 13)    # contoh: jam 17:00
    today = datetime.now().date()
    for message in client.iter_messages(chat_username):
        if message.photo:
            msg_datetime = message.date.astimezone()  # pastikan zona waktu lokal
            msg_date = msg_datetime.date()
            msg_time = msg_datetime.time()
            if msg_date == today and allowed_start <= msg_time <= allowed_end:
                client.download_media(message, download_folder)
                print('Downloaded:', message.id)

print('Selesai download semua foto.')