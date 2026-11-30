/* ==========================================================================
   PINAR ALPER VIP AKADEMİ — KAYAR ŞUBE GEÇİŞ, SINAV BAŞVURU VE RANDEVU MOTORU
   Sol: Bolu Merkez VIP Şubesi (Siyah & Altın)
   Sağ: Gerede VIP Şubesi (Beyaz & Siyah)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const headerMonoImg = document.getElementById('headerMonoImg');
  const slideBolu = document.getElementById('slideBolu');
  const slideGerede = document.getElementById('slideGerede');
  const brandHomeLink = document.getElementById('brandHomeLink');

  const ayarlar = window.PINAR_ALPER_AYARLAR || {};
  let activeBranch = 'bolu';

  // Randevu tarih seçicilerine varsayılan olarak yarının tarihini ata
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"]').forEach((input) => {
    input.min = new Date().toISOString().split('T')[0];
    if (!input.value) input.value = tomorrow;
  });

  // --------------------------------------------------------------------------
  // YARDIMCI FONKSİYONLAR: GOOGLE E-TABLOLAR GÖNDERİMİ & WHATSAPP LİNKİ
  // --------------------------------------------------------------------------
  async function sendToGoogleSheets(payload) {
    let sentAny = false;

    // 1. Google E-Tablolar (Google Sheets Web App URL tanımlıysa)
    const url = (ayarlar.googleSheetsWebAppUrl || '').trim();
    if (url) {
      try {
        await fetch(url, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        });
        sentAny = true;
      } catch (err) {
        console.warn('Google E-Tablo gönderim uyarısı:', err);
      }
    }

    // 2. Doğrudan E-Posta Bildirimi (efey2403@gmail.com)
    const targetEmail = (ayarlar.bildirimEpostasi || '').trim();
    if (targetEmail && window.location.protocol.startsWith('http')) {
      try {
        const subject =
          payload.formType === 'sinav_basvurusu'
            ? `Yeni TG Sınav Başvurusu: ${payload.studentName} (${payload.branch})`
            : `Yeni Dershane Randevusu: ${payload.fullName} (${payload.branch})`;

        await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            _subject: subject,
            _template: 'table',
            ...payload
          })
        });
        sentAny = true;
      } catch (err) {
        console.warn('E-posta bildirim uyarısı:', err);
      }
    }

    return sentAny;
  }

  function getBranchWhatsappNo(branchTextOrKey) {
    const lower = String(branchTextOrKey || '').toLowerCase();
    if (lower.includes('gerede')) {
      return (ayarlar.gerede && ayarlar.gerede.whatsappNo) || '905438260809';
    }
    return (ayarlar.bolu && ayarlar.bolu.whatsappNo) || '905438260809';
  }

  function buildWhatsappUrl(phoneNo, messageText) {
    const cleanPhone = String(phoneNo).replace(/\D/g, '');
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(messageText)}`;
  }

  // --------------------------------------------------------------------------
  // 1. SOL (BOLU) <-> SAĞ (GEREDE) TEMİZ KAYMA ANİMASYONU İLE ŞUBE GEÇİŞİ
  // --------------------------------------------------------------------------
  function switchBranch(targetBranch) {
    if (targetBranch !== 'bolu' && targetBranch !== 'gerede') return;
    activeBranch = targetBranch;

    body.setAttribute('data-active-branch', targetBranch);

    if (headerMonoImg) {
      headerMonoImg.src =
        targetBranch === 'bolu'
          ? 'assets/monogram-gold.svg'
          : 'assets/monogram-black.svg';
    }

    document.querySelectorAll('.branch-switcher__btn').forEach((btn) => {
      const isMatch = btn.getAttribute('data-switch-branch') === targetBranch;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });
  }

  document.querySelectorAll('[data-switch-branch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-switch-branch');
      switchBranch(target);
    });
  });

  if (brandHomeLink) {
    brandHomeLink.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --------------------------------------------------------------------------
  // 2. AKTİF ŞUBE İÇİNDEKİ BÖLÜMLERE YUMUŞAK KAYDIRMA
  // --------------------------------------------------------------------------
  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sectionId = btn.getAttribute('data-jump');
      const currentSlide = activeBranch === 'bolu' ? slideBolu : slideGerede;
      if (!currentSlide || !sectionId) return;

      const targetEl = currentSlide.querySelector(`[data-section-id="${sectionId}"]`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --------------------------------------------------------------------------
  // 3. TÜRKİYE GENELİ SINAV FİLTRELEME (ORTAOKUL LGS / LİSE YKS / BURSLULUK)
  // --------------------------------------------------------------------------
  document.querySelectorAll('[data-exam-filter]').forEach((filterGroup) => {
    const branchKey = filterGroup.getAttribute('data-exam-filter');
    const examGrid = document.querySelector(`[data-exam-grid="${branchKey}"]`);
    const buttons = filterGroup.querySelectorAll('.filter-pill');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        const filter = btn.getAttribute('data-filter');
        if (!examGrid) return;

        examGrid.querySelectorAll('.exam-item').forEach((item) => {
          const itemType = item.getAttribute('data-type');
          if (filter === 'all' || itemType === filter) {
            item.classList.remove('is-hidden');
          } else {
            item.classList.add('is-hidden');
          }
        });
      });
    });
  });

  // --------------------------------------------------------------------------
  // 4. TÜRKİYE GENELİ SINAV BAŞVURU SİSTEMİ (E-TABLO + WHATSAPP + YAZDIRMA)
  // --------------------------------------------------------------------------
  const examModal = document.getElementById('examModal');
  const closeExamModal = document.getElementById('closeExamModal');
  const modalBranchSelect = document.getElementById('modalBranchSelect');
  const modalExamSelect = document.getElementById('modalExamSelect');
  const examRegistrationForm = document.getElementById('examRegistrationForm');
  const examPassTicket = document.getElementById('examPassTicket');
  const btnTicketWhatsapp = document.getElementById('btnTicketWhatsapp');
  const btnPrintTicket = document.getElementById('btnPrintTicket');
  const btnSubmitExamForm = document.getElementById('btnSubmitExamForm');
  const ticketStatusBadge = document.getElementById('ticketStatusBadge');

  document.querySelectorAll('[data-open-exam-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const examName = btn.getAttribute('data-open-exam-modal');
      const branchName = btn.getAttribute('data-branch-name');

      if (examPassTicket) examPassTicket.hidden = true;
      if (modalBranchSelect && branchName) modalBranchSelect.value = branchName;
      if (modalExamSelect && examName) modalExamSelect.value = examName;

      if (examModal) {
        examModal.classList.add('is-open');
        examModal.setAttribute('aria-hidden', 'false');
      }
    });
  });

  function hideModal() {
    if (!examModal) return;
    examModal.classList.remove('is-open');
    examModal.setAttribute('aria-hidden', 'true');
  }

  if (closeExamModal) {
    closeExamModal.addEventListener('click', hideModal);
  }

  window.addEventListener('click', (e) => {
    if (e.target === examModal) hideModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideModal();
  });

  if (examRegistrationForm) {
    examRegistrationForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = new FormData(examRegistrationForm);
      const code = 'PA-2026-' + Math.floor(1000 + Math.random() * 9000);

      const payload = {
        formType: 'sinav_basvurusu',
        ticketCode: code,
        branch: String(data.get('branch') || '-'),
        examName: String(data.get('examName') || '-'),
        studentName: String(data.get('studentName') || '-'),
        studentPhone: String(data.get('studentPhone') || '-'),
        studentGrade: String(data.get('studentGrade') || '-'),
        studentSchool: String(data.get('studentSchool') || '-'),
        session: String(data.get('session') || '-')
      };

      // WhatsApp onay mesajını hazırla
      const waNo = getBranchWhatsappNo(payload.branch);
      const waMessage =
        `Merhaba Pınar Alper VIP (${payload.branch}),\n` +
        `Web sitenizden Türkiye Geneli Sınav Başvurusu yaptım:\n\n` +
        `• Kayıt Kodu: ${payload.ticketCode}\n` +
        `• Öğrenci: ${payload.studentName}\n` +
        `• Sınıf / Alan: ${payload.studentGrade}\n` +
        `• Okul: ${payload.studentSchool}\n` +
        `• Sınav: ${payload.examName}\n` +
        `• Oturum: ${payload.session}\n` +
        `• Telefon: ${payload.studentPhone}`;

      const waUrl = buildWhatsappUrl(waNo, waMessage);
      if (btnTicketWhatsapp) {
        btnTicketWhatsapp.href = waUrl;
      }

      document.getElementById('ticketName').textContent = payload.studentName;
      document.getElementById('ticketBranch').textContent = payload.branch;
      document.getElementById('ticketExam').textContent = payload.examName;
      document.getElementById('ticketSessionInfo').textContent = `${payload.studentGrade} • ${payload.session}`;
      document.getElementById('ticketSchool').textContent = payload.studentSchool;
      document.getElementById('ticketCode').textContent = payload.ticketCode;

      if (examPassTicket) {
        examPassTicket.hidden = false;
      }

      // Tarayıcı açılır pencere (popup) engelleyicisine takılmaması için
      // kullanıcı tıklaması anında doğrudan WhatsApp penceresini aç
      if (ayarlar.otomatikWhatsappAc) {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      }

      if (btnSubmitExamForm) {
        btnSubmitExamForm.disabled = true;
        btnSubmitExamForm.textContent = 'Kaydınız İşleniyor...';
      }

      const savedToSheets = await sendToGoogleSheets(payload);

      if (btnSubmitExamForm) {
        btnSubmitExamForm.disabled = false;
        btnSubmitExamForm.textContent = 'Sınav Kaydını Tamamla & Giriş Belgesi Oluştur';
      }

      if (ticketStatusBadge) {
        ticketStatusBadge.textContent = savedToSheets
          ? '✓ BAŞVURUNUZ KAYDEDİLDİ & WHATSAPP ONAYINA YÖNLENDİRİLDİ'
          : '✓ SINAV GİRİŞ BELGENİZ OLUŞTURULDU & WHATSAPP AÇILDI';
      }
    });
  }

  // Sınav Giriş Belgesini Yazdırma
  if (btnPrintTicket) {
    btnPrintTicket.addEventListener('click', () => {
      window.print();
    });
  }

  // --------------------------------------------------------------------------
  // 5. RANDEVU OLUŞTURMA SİSTEMİ (E-TABLO + WHATSAPP ONAY KARTI)
  // --------------------------------------------------------------------------
  document.querySelectorAll('[data-contact-form]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const branchName = form.getAttribute('data-contact-form') || 'Bolu Merkez VIP Şubesi';
      const branchKey = form.getAttribute('data-branch-key') || 'bolu';
      const statusEl = form.querySelector('.form-status');
      const submitBtn = form.querySelector('button[type="submit"]');

      const data = new FormData(form);
      const appointmentCode = 'RN-2026-' + Math.floor(1000 + Math.random() * 9000);

      const payload = {
        formType: 'randevu',
        appointmentCode,
        branch: branchName,
        fullName: String(data.get('fullName') || '-'),
        phone: String(data.get('phone') || '-'),
        grade: String(data.get('grade') || '-'),
        topic: String(data.get('topic') || '-'),
        preferredDate: String(data.get('preferredDate') || '-'),
        preferredTime: String(data.get('preferredTime') || '-')
      };

      const waNo = getBranchWhatsappNo(branchKey);
      const waMessage =
        `Merhaba Pınar Alper VIP (${branchName}),\n` +
        `Web sitenizden görüşme randevusu oluşturdum:\n\n` +
        `• Randevu Kodu: ${payload.appointmentCode}\n` +
        `• Ad Soyad: ${payload.fullName}\n` +
        `• Sınıf: ${payload.grade}\n` +
        `• Tarih / Saat: ${payload.preferredDate} - Saat ${payload.preferredTime}\n` +
        `• Telefon: ${payload.phone}`;

      const waUrl = buildWhatsappUrl(waNo, waMessage);

      // Tıklama anında doğrudan WhatsApp onay ekranını aç
      if (ayarlar.otomatikWhatsappAc) {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Randevunuz Oluşturuluyor...';
      }

      await sendToGoogleSheets(payload);

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = '💬 Randevuyu Oluştur & WhatsApp Onayı Al';
      }

      if (statusEl) {
        statusEl.innerHTML = '';
        const box = document.createElement('div');
        box.className = 'appointment-confirm-box';

        const title = document.createElement('strong');
        title.textContent = `✓ Randevunuz Oluşturuldu (${payload.appointmentCode})`;

        const desc = document.createElement('p');
        desc.textContent = `${payload.fullName} — ${payload.preferredDate} Saat ${payload.preferredTime} için ${branchName} randevu talebiniz alındı ve WhatsApp onay ekranı açıldı.`;

        const waBtn = document.createElement('a');
        waBtn.href = waUrl;
        waBtn.target = '_blank';
        waBtn.rel = 'noopener noreferrer';
        waBtn.className = 'btn btn--whatsapp btn--sm';
        waBtn.textContent = '💬 WhatsApp Penceresini Tekrar Aç';

        box.appendChild(title);
        box.appendChild(desc);
        box.appendChild(waBtn);
        statusEl.appendChild(box);
      }
    });
  });
});
