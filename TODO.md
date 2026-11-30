# bi.Design Yol Haritası

## v0.1 — Çarşamba teslim

Hedef: XSLT aç, düzenle, önizle, kaydet. Kurulabilir bir .exe.

### Bitenler
- [x] Proje kurulumu (Tauri 2, React, Vite, Biome)
- [x] Toolbar, editör, önizleme yerleşimi
- [x] XSLT açma
- [x] Monaco editör
- [x] Canlı önizleme (debounce, hata yakalama)
- [x] Panel ayırıcı

### Kalanlar
1. [ ] Kaydet
2. [ ] Farklı Kaydet
3. [ ] Editörde scrollbar titremesi
4. [ ] Büyük dosya testi (kaşeli, base64'ü büyük XSLT ile hız kontrolü)
5. [ ] Kaydedilmemiş değişiklik uyarısı (başlıkta `*`, kapatırken sor)
6. [ ] Geçici uygulama ikonu
7. [ ] `tauri build` ile .exe üret, başka bilgisayarda dene

## v0.2 ve sonrası

Editör
- [ ] Kendi editör temamız
- [ ] Açık / koyu tema (editör de birlikte değişsin)
- [ ] `<style>` içindeki CSS'in renklenmesi
- [ ] Format (Alt+Shift+F)
- [ ] fatura.xml'i ayrı sekmede görme
- [ ] Dosya sekmeleri
- [ ] Önizlemede sayfa görünümü (kenar boşlukları)
- [ ] Açık dosyanın yolu

Araçlar
- [ ] Bul: önizlemede tıkla, XSLT'de satırı göster
- [ ] Base64 aracı
- [ ] XSLT'yi faturadan çıkar / faturaya göm
- [ ] UBL-TR snippet'leri, autocomplete
- [ ] PDF çıktısı

Uygulama
- [ ] Ayarlar (tema, autosave)
- [ ] Autosave
- [ ] XSLT 2.0 / 3.0 (SaxonJS)
- [ ] Otomatik güncelleme
- [ ] Kalıcı logo ve ikon seti
- [ ] Kurulumda seçenekler (masaüstü kısayolu, .xslt ile aç)
- [ ] Tasarım turu

## Kapsam dışı
- Yenile butonu, tema/skin butonları
- AI asistanı
- Dosya ilişkilendirmelerini sormadan değiştirmek
