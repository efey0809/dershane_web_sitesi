/* ==========================================================================
   PINAR ALPER VIP AKADEMİ — GOOGLE E-TABLOLAR + OTOMATİK WHATSAPP BİLDİRİM KODU
   ==========================================================================
   BU KOD NE İŞE YARAR?
   1. Web sitesinden bir öğrenci/veli "Randevu" veya "Sınav Başvurusu" yaptığında
      kullanıcıyı WhatsApp'a yönlendirmeden arka planda sessizce bu E-Tablo'ya kaydeder.
   2. Tabloya yeni satır eklendiği saniyede, bu script arka planda çalışarak
      SİZİN / ANNENİZİN WhatsApp numarasına (0543 826 08 09) tüm detaylarla
      otomatik WhatsApp bildirimi ve E-Posta bildirimi gönderir!
   ========================================================================== */

// 1. E-POSTA BİLDİRİM ADRESİ
const BILDIRIM_EPOSTASI = "efey2403@gmail.com";

// 2. WHATSAPP BİLDİRİM AYARLARI (CallMeBot Ücretsiz Kişisel Bildirim Servisi)
// Kendi telefonunuzdan (0543 826 08 09) WhatsApp üzerinden +34 644 71 81 99 numarasına
// "I allow callmebot to send me messages" mesajını gönderdiğinizde size gelen
// 6-7 haneli API Key kodunu aşağıya yazın:
const WHATSAPP_NUMARASI = "905438260809";
const CALLMEBOT_API_KEY = ""; // Örn: "1234567" (Kodu aldığınızda buraya yazın)

// İsterseniz annenizin numarasını da ikinci alıcı olarak ekleyebilirsiniz:
const ANNE_WHATSAPP_NUMARASI = ""; // Örn: "905XXXXXXXXX"
const ANNE_CALLMEBOT_API_KEY = "";

function whatsappBildirimiGonder(mesajMetni) {
  const alicilar = [
    { tel: WHATSAPP_NUMARASI, key: CALLMEBOT_API_KEY },
    { tel: ANNE_WHATSAPP_NUMARASI, key: ANNE_CALLMEBOT_API_KEY }
  ];

  alicilar.forEach(function (alici) {
    if (alici.tel && alici.key) {
      try {
        const url =
          "https://api.callmebot.com/whatsapp.php?phone=" +
          encodeURIComponent(alici.tel) +
          "&text=" +
          encodeURIComponent(mesajMetni) +
          "&apikey=" +
          encodeURIComponent(alici.key);
        UrlFetchApp.fetch(url, { muteHttpExceptions: true });
      } catch (err) {
        Logger.log("WhatsApp bildirim hatası: " + err);
      }
    }
  });
}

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

      const ozetMesaj =
        "📝 *YENİ TG SINAV BAŞVURUSU*\n" +
        "------------------------\n" +
        "• *Şube:* " + (data.branch || "-") + "\n" +
        "• *Öğrenci:* " + (data.studentName || "-") + "\n" +
        "• *Telefon:* " + (data.studentPhone || "-") + "\n" +
        "• *Sınıf/Alan:* " + (data.studentGrade || "-") + "\n" +
        "• *Okul:* " + (data.studentSchool || "-") + "\n" +
        "• *Sınav:* " + (data.examName || "-") + "\n" +
        "• *Oturum:* " + (data.session || "-") + "\n" +
        "• *Kayıt Kodu:* " + (data.ticketCode || "-");

      // 1. WhatsApp'tan Sana / Annene Bildirim Düşür
      whatsappBildirimiGonder(ozetMesaj);

      // 2. E-Posta Bildirimi Gönder
      if (BILDIRIM_EPOSTASI) {
        MailApp.sendEmail({
          to: BILDIRIM_EPOSTASI,
          subject: "📝 Yeni TG Sınav Başvurusu: " + (data.studentName || "") + " (" + (data.branch || "") + ")",
          body: ozetMesaj.replace(/\*/g, "") + "\n• Tarih: " + tarihSaat
        });
      }
    } else {
      // Randevu Formu
      let sheet = ss.getSheetByName("Randevular");
      if (!sheet) {
        sheet = ss.insertSheet("Randevular");
        sheet.appendRow([
          "Kayıt Tarihi",
          "Randevu Kodu",
          "Şube",
          "Veli / Öğrenci Adı Soyadı",
          "Telefon Numarası",
          "Sınıf Düzeyi",
          "Randevu Günü",
          "Randevu Saati",
          "Durum"
        ]);
        sheet.getRange("A1:I1").setFontWeight("bold");
      }

      sheet.appendRow([
        tarihSaat,
        data.appointmentCode || "-",
        data.branch || "-",
        data.fullName || "-",
        data.phone || "-",
        data.grade || "-",
        data.preferredDate || "-",
        data.preferredTime || "-",
        "Randevu Onaylandı"
      ]);

      const randevuMesaji =
        "📅 *YENİ DERSHANE RANDEVUSU*\n" +
        "------------------------\n" +
        "• *Şube:* " + (data.branch || "-") + "\n" +
        "• *Ad Soyad:* " + (data.fullName || "-") + "\n" +
        "• *Telefon:* " + (data.phone || "-") + "\n" +
        "• *Sınıf:* " + (data.grade || "-") + "\n" +
        "• *Randevu Günü:* " + (data.preferredDate || "-") + "\n" +
        "• *Randevu Saati:* " + (data.preferredTime || "-") + "\n" +
        "• *Randevu Kodu:* " + (data.appointmentCode || "-");

      // 1. WhatsApp'tan Sana / Annene Bildirim Düşür
      whatsappBildirimiGonder(randevuMesaji);

      // 2. E-Posta Bildirimi Gönder
      if (BILDIRIM_EPOSTASI) {
        MailApp.sendEmail({
          to: BILDIRIM_EPOSTASI,
          subject: "📅 Yeni Dershane Randevusu: " + (data.fullName || "") + " (" + (data.branch || "") + ")",
          body: randevuMesaji.replace(/\*/g, "") + "\n• Kayıt Zamanı: " + tarihSaat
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
