/* ==========================================================================
   PINAR ALPER VIP AKADEMİ — GOOGLE E-TABLOLAR (GOOGLE SHEETS) OTOMASYON KODU
   ==========================================================================
   BU KOD NE İŞE YARAR?
   Web sitenizden yapılan tüm "Türkiye Geneli Sınav Başvurularını" ve
   "Tanışma / Kayıt Randevularını" otomatik olarak Google E-Tablonuza iki ayrı
   sayfa (sekme) halinde kaydeder ve annenizin e-posta adresine anlık bildirim gönderir.

   NASIL KURULUR? (Sadece 1 Kez Yapılır - 2 Dakika):
   1. Google hesabınızla https://sheets.new adresine girip yeni bir E-Tablo açın.
   2. Tablonun adına "Pınar Alper VIP - Sınav ve Randevu Kayıtları" yazın.
   3. Üst menüden "Uzantılar (Extensions)" -> "Apps Script" seçeneğine tıklayın.
   4. Açılan ekrandaki mevcut kısa kodu silip, BU DOSYADAKİ TÜM KODU yapıştırın.
   5. Aşağıdaki BILDIRIM_EPOSTASI kısmına annenizin (veya sizin) Gmail adresinizi yazın.
   6. Sağ üstteki mavi "Dağıt (Deploy)" -> "Yeni dağıtım (New deployment)" butonuna basın.
   7. Sol üstteki çark ikonundan "Web uygulaması (Web app)" seçin:
      - Şunun olarak çalıştır (Execute as): "Ben (Me)"
      - Erişimi olanlar (Who has access): "Herkes (Anyone)"  <-- ÇOK ÖNEMLİ!
   8. "Dağıt (Deploy)" butonuna basın, izin verin ve çıkan "Web uygulaması URL'si"
      (https://script.google.com/macros/s/.../exec) linkini kopyalayıp
      klasördeki `ayarlar.js` dosyasının içindeki `googleSheetsWebAppUrl` kısmına yapıştırın!
   ========================================================================== */

const BILDIRIM_EPOSTASI = ""; // Örn: "pinaralpervip@gmail.com" (Boş bırakırsanız sadece tabloya yazar)

function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const rawData = e.postData ? e.postData.contents : "{}";
    const data = JSON.parse(rawData);
    const tarihSaat = Utilities.formatDate(new Date(), "GMT+3", "dd.MM.yyyy HH:mm");

    if (data.formType === "sinav_basvurusu") {
      let sheet = ss.getSheetByName("Sinav_Basvurulari");
      if (!sheet) {
        sheet = ss.insertSheet("Sinav_Basvurulari");
        sheet.appendRow([
          "Kayıt Tarihi",
          "Kayıt Kodu",
          "Şube",
          "Seçilen Sınav",
          "Öğrenci Adı Soyadı",
          "Veli / Öğrenci Telefonu",
          "Sınıf & Alan",
          "Mevcut Okulu",
          "Tercih Edilen Oturum",
          "Durum"
        ]);
        sheet.getRange("A1:J1").setFontWeight("bold");
      }

      sheet.appendRow([
        tarihSaat,
        data.ticketCode || "-",
        data.branch || "-",
        data.examName || "-",
        data.studentName || "-",
        data.studentPhone || "-",
        data.studentGrade || "-",
        data.studentSchool || "-",
        data.session || "-",
        "Yeni Başvuru"
      ]);

      if (BILDIRIM_EPOSTASI) {
        MailApp.sendEmail({
          to: BILDIRIM_EPOSTASI,
          subject: "📝 Yeni TG Sınav Başvurusu: " + (data.studentName || "") + " (" + (data.branch || "") + ")",
          body:
            "Pınar Alper VIP Web Sitesinden Yeni Sınav Başvurusu Geldi!\n\n" +
            "Kayıt Kodu: " + (data.ticketCode || "-") + "\n" +
            "Şube: " + (data.branch || "-") + "\n" +
            "Sınav: " + (data.examName || "-") + "\n" +
            "Öğrenci Adı Soyadı: " + (data.studentName || "-") + "\n" +
            "Telefon: " + (data.studentPhone || "-") + "\n" +
            "Sınıf / Alan: " + (data.studentGrade || "-") + "\n" +
            "Okulu: " + (data.studentSchool || "-") + "\n" +
            "Oturum: " + (data.session || "-") + "\n" +
            "Tarih: " + tarihSaat
        });
      }
    } else {
      // Randevu ve İletişim Formu
      let sheet = ss.getSheetByName("Randevular");
      if (!sheet) {
        sheet = ss.insertSheet("Randevular");
        sheet.appendRow([
          "Kayıt Tarihi",
          "Randevu Kodu",
          "Şube",
          "Veli / Öğrenci Adı Soyadı",
          "Telefon Numarası",
          "Sınıf / Kademe",
          "Randevu Konusu",
          "Tercih Edilen Gün",
          "Tercih Edilen Saat",
          "Not / Durum"
        ]);
        sheet.getRange("A1:J1").setFontWeight("bold");
      }

      sheet.appendRow([
        tarihSaat,
        data.appointmentCode || "-",
        data.branch || "-",
        data.fullName || "-",
        data.phone || "-",
        data.grade || "-",
        data.topic || "-",
        data.preferredDate || "-",
        data.preferredTime || "-",
        "Randevu Bekliyor"
      ]);

      if (BILDIRIM_EPOSTASI) {
        MailApp.sendEmail({
          to: BILDIRIM_EPOSTASI,
          subject: "📅 Yeni Dershane Randevusu: " + (data.fullName || "") + " (" + (data.branch || "") + ")",
          body:
            "Pınar Alper VIP Web Sitesinden Yeni Randevu Talebi Geldi!\n\n" +
            "Randevu Kodu: " + (data.appointmentCode || "-") + "\n" +
            "Şube: " + (data.branch || "-") + "\n" +
            "Ad Soyad: " + (data.fullName || "-") + "\n" +
            "Telefon: " + (data.phone || "-") + "\n" +
            "Sınıf: " + (data.grade || "-") + "\n" +
            "Konu: " + (data.topic || "-") + "\n" +
            "Randevu Günü: " + (data.preferredDate || "-") + "\n" +
            "Randevu Saati: " + (data.preferredTime || "-") + "\n" +
            "Kayıt Zamanı: " + tarihSaat
        });
      }
    }

    return ContentService.createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
