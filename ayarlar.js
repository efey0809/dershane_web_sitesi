/* ==========================================================================
   PINAR ALPER VIP AKADEMİ — MERKEZİ SİTE VE BİLDİRİM AYARLARI (ayarlar.js)
   --------------------------------------------------------------------------
   Telefon numaralarını, WhatsApp hattını ve Google E-Tablo bağlantı linkini
   kodların arasında aramadan sadece bu dosyadan değiştirebilirsiniz.
   ========================================================================== */

window.PINAR_ALPER_AYARLAR = {
  // 1. GOOGLE E-TABLOLAR (ONLINE EXCEL) BAĞLANTI ADRESİ
  // google-etablo-kodu.gs dosyasındaki adımları yaptığınızda size verilen
  // "https://script.google.com/macros/s/..../exec" linkini aşağıya yapıştırın:
  googleSheetsWebAppUrl: "",

  // 2. OTOMATİK WHATSAPP YÖNLENDİRMESİ
  // true olursa: Başvuru veya randevu kaydedildiği anda annenizin/şubenin
  // WhatsApp hattına hazır onay mesajı penceresi de açar.
  otomatikWhatsappAc: false,

  // 3. BOLU MERKEZ ŞUBESİ BİLGİLERİ
  bolu: {
    subeAdi: "Bolu Merkez VIP Şubesi",
    // WhatsApp numarasını başında 90 olacak şekilde boşluksuz yazın (Örn: "905423741401")
    whatsappNo: "905438260809",
    sabitTelefon: "0 (374) 215 00 14",
    cepTelefon: "0 (543) 826 08 09",
    eposta: "bolu@pinaralpervip.com",
    acikAdres: "Tabaklar Mah. İzzet Baysal Cad. VIP Eğitim Plaza No: 42 Kat: 2-3, Merkez / BOLU",
    calismaSaatleri: "Pazartesi – Pazar: 08:30 – 21:30"
  },

  // 4. GEREDE ŞUBESİ BİLGİLERİ
  gerede: {
    subeAdi: "Gerede VIP Şubesi",
    // WhatsApp numarasını başında 90 olacak şekilde boşluksuz yazın (Örn: "905423741402")
    whatsappNo: "905423741402",
    sabitTelefon: "0 (374) 311 00 14",
    cepTelefon: "0 (542) 374 14 02",
    eposta: "gerede@pinaralpervip.com",
    acikAdres: "Kitirler Mah. Atatürk Bulvarı Cumhuriyet Meydanı No: 24 Kat: 2, Gerede / BOLU",
    calismaSaatleri: "Pazartesi – Pazar: 08:30 – 21:00"
  }
};
