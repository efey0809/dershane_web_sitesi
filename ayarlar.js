/* ==========================================================================
   PINAR ALPER VIP AKADEMİ — MERKEZİ SİTE VE BİLDİRİM AYARLARI (ayarlar.js)
   --------------------------------------------------------------------------
   Telefon numaralarını, WhatsApp hattını ve Google E-Tablo bağlantı linkini
   kodların arasında aramadan sadece bu dosyadan değiştirebilirsiniz.
   ========================================================================== */

window.PINAR_ALPER_AYARLAR = {
  // 1. BİLDİRİM E-POSTASI (Form doldurulduğunda otomatik bildirim gidecek adres)
  bildirimEpostasi: "efey2403@gmail.com",

  // 2. GOOGLE E-TABLOLAR (ONLINE EXCEL) BAĞLANTI ADRESİ
  // google-etablo-kodu.gs dosyasındaki adımları yaptığınızda size verilen
  // "https://script.google.com/macros/s/..../exec" linkini aşağıya yapıştırın:
  googleSheetsWebAppUrl: "",

  // 3. OTOMATİK WHATSAPP YÖNLENDİRMESİ
  // false olursa: Kullanıcı sitede formu doldurduğunda kullanıcıya WhatsApp penceresi açılmaz;
  // kayıt arka planda sessizce E-Tablo'ya düşer ve E-Tablo içindeki script SİZE WhatsApp bildirimi atar.
  otomatikWhatsappAc: false,

  // 4. BOLU MERKEZ ŞUBESİ BİLGİLERİ
  bolu: {
    subeAdi: "Bolu Merkez VIP Şubesi",
    whatsappNo: "905438260809",
    sabitTelefon: "0 (543) 826 08 09",
    cepTelefon: "0 (543) 826 08 09",
    eposta: "efey2403@gmail.com",
    acikAdres: "Tabaklar Mah. İzzet Baysal Cad. VIP Eğitim Plaza No: 42 Kat: 2-3, Merkez / BOLU",
    calismaSaatleri: "Pazartesi – Pazar: 08:30 – 21:30"
  },

  // 5. GEREDE ŞUBESİ BİLGİLERİ
  gerede: {
    subeAdi: "Gerede VIP Şubesi",
    whatsappNo: "905438260809",
    sabitTelefon: "0 (543) 826 08 09",
    cepTelefon: "0 (543) 826 08 09",
    eposta: "efey2403@gmail.com",
    acikAdres: "Kitirler Mah. Atatürk Bulvarı Cumhuriyet Meydanı No: 24 Kat: 2, Gerede / BOLU",
    calismaSaatleri: "Pazartesi – Pazar: 08:30 – 21:00"
  }
};
