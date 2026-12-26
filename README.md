# Remotion GitHub Actions Starter

Proyek ini membuat video MP4 menggunakan Remotion dan GitHub Actions. Kamu dapat menjalankannya dari browser HP.

## Isi awal
- Format vertikal 1080 x 1920 (9:16)
- 30 FPS
- Durasi dapat dipilih 15, 30, 45, atau 60 detik
- Input judul, subtitle, dan warna aksen
- Output MP4 di GitHub Actions Artifact

## Cara memasang dari HP
1. Buat repository baru di https://github.com/new
2. Beri nama `remotion-video-generator`.
3. Pilih **Public** dan jangan centang README, .gitignore, atau License (repository kosong).
4. Buka repository tersebut.
5. Pilih **Add file** → **Upload files**.
6. Unggah seluruh isi ZIP ini setelah diekstrak. Pastikan folder `.github/workflows` ikut terunggah.
7. Tekan **Commit changes**.

> Jika browser HP tidak menampilkan folder tersembunyi `.github`, gunakan tampilan Desktop site di menu browser. Workflow harus berada tepat di `.github/workflows/render-video.yml`.

## Cara render
1. Buka tab **Actions** di repository.
2. Pilih **Render Remotion Video**.
3. Tekan **Run workflow**.
4. Isi judul, subtitle, warna HEX, dan durasi.
5. Tekan **Run workflow** lagi.
6. Buka proses yang berjalan dan tunggu sampai status hijau (Success).
7. Pada bagian **Artifacts**, unduh `remotion-video-...`. ZIP Artifact berisi `video.mp4`.

## Catatan biaya dan batasan
- Workflow hanya berjalan saat kamu menekan Run workflow.
- GitHub Actions untuk repository publik dapat memakai runner standar GitHub tanpa biaya penggunaan runner standar, sesuai kebijakan GitHub yang berlaku.
- GitHub dapat mengubah kebijakan kuota, dan batas ukuran/durasi render tetap berlaku.
- Artifact disimpan 7 hari pada workflow ini. Unduh hasilnya sebelum kedaluwarsa.
- Jangan menyimpan API key, token, atau password di file repository publik.
- Template ini membuat video motion-graphics sederhana. Belum membuat gambar AI, voice-over, musik, atau adegan video generatif secara otomatis.

## Pengembangan berikutnya
Tambahkan aset gambar/audio berlisensi, narasi TTS, subtitle per adegan, dan komponen Remotion tambahan. Jangan mengunggah materi berhak cipta tanpa izin.
