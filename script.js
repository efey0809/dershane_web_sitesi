/* ==========================================================================
   PINAR ALPER VIP AKADEMİ — ETKİLEŞİM VE KAYDIRILABİLİR ÇİFT ŞUBE MOTORU
   Sol: Bolu Merkez VIP Şubesi (Siyah & Altın)
   Sağ: Gerede VIP Şubesi (Beyaz & Siyah)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const dualStage = document.getElementById('dualStage');
  const boluPane = document.getElementById('boluPane');
  const geredePane = document.getElementById('geredePane');
  const splitDivider = document.getElementById('splitDivider');
  const branchSplitRange = document.getElementById('branchSplitRange');
  const btnFocusBolu = document.getElementById('btnFocusBolu');
  const btnFocusGerede = document.getElementById('btnFocusGerede');
  const btnResetSplit = document.getElementById('btnResetSplit');
  const dockOpenBolu = document.getElementById('dockOpenBolu');
  const dockOpenGerede = document.getElementById('dockOpenGerede');
  const syncScrollToggle = document.getElementById('syncScrollToggle');

  // --------------------------------------------------------------------------
  // 1. SOL (BOLU) VE SAĞ (GEREDE) KAYDIRILABİLİR EKRAN BÖLME SİSTEMİ
  // --------------------------------------------------------------------------
  let currentBoluPct = 50;

  function applySplitPercentage(pct) {
    const clamped = Math.max(0, Math.min(100, Number(pct)));
    currentBoluPct = clamped;

    btnFocusBolu.classList.remove('is-active');
    btnFocusGerede.classList.remove('is-active');
    btnResetSplit.classList.remove('active');

    if (clamped >= 86) {
      // Sol Taraf (Bolu) Tam Odak, Sağ Taraf (Gerede) İnce Dikey Kulakçık
      document.documentElement.style.setProperty('--bolu-share', 'calc(100% - 62px)');
      document.documentElement.style.setProperty('--gerede-share', '48px');
      boluPane.classList.remove('is-collapsed');
      geredePane.classList.add('is-collapsed');
      btnFocusBolu.classList.add('is-active');
      dualStage.setAttribute('data-view-mode', 'bolu-focus');
    } else if (clamped <= 14) {
      // Sağ Taraf (Gerede) Tam Odak, Sol Taraf (Bolu) İnce Dikey Kulakçık
      document.documentElement.style.setProperty('--bolu-share', '48px');
      document.documentElement.style.setProperty('--gerede-share', 'calc(100% - 62px)');
      boluPane.classList.add('is-collapsed');
      geredePane.classList.remove('is-collapsed');
      btnFocusGerede.classList.add('is-active');
      dualStage.setAttribute('data-view-mode', 'gerede-focus');
    } else {
      // İki Şube Yan Yana Kaydırılabilir Split Görünüm
      const boluCalc = `calc(${clamped}% - 7px)`;
      const geredeCalc = `calc(${100 - clamped}% - 7px)`;
      document.documentElement.style.setProperty('--bolu-share', boluCalc);
      document.documentElement.style.setProperty('--gerede-share', geredeCalc);
      boluPane.classList.remove('is-collapsed');
      geredePane.classList.remove('is-collapsed');
      dualStage.setAttribute('data-view-mode', 'split');
      if (Math.abs(clamped - 50) <= 3) {
        btnResetSplit.classList.add('active');
      }
    }

    if (branchSplitRange) {
      branchSplitRange.value = String(Math.round(clamped));
      branchSplitRange.style.background = `linear-gradient(90deg, #CFB37E 0%, #CFB37E ${clamped}%, #FFFFFF ${clamped}%, #FFFFFF 100%)`;
    }
  }

  // Range Input ile Kaydırma
  if (branchSplitRange) {
    branchSplitRange.addEventListener('input', (e) => {
      // Sağa çekildikçe veya sola çekildikçe:
      // Sol = Bolu, Sağ = Gerede.
      applySplitPercentage(Number(e.target.value));
    });
  }

  // Hızlı Şube Odak Butonları
  if (btnFocusBolu) {
    btnFocusBolu.addEventListener('click', () => {
      applySplitPercentage(currentBoluPct >= 86 ? 50 : 94);
    });
  }

  if (btnFocusGerede) {
    btnFocusGerede.addEventListener('click', () => {
      applySplitPercentage(currentBoluPct <= 14 ? 50 : 6);
    });
  }

  if (btnResetSplit) {
    btnResetSplit.addEventListener('click', () => applySplitPercentage(50));
  }

  if (dockOpenBolu) {
    dockOpenBolu.addEventListener('click', () => applySplitPercentage(50));
  }

  if (dockOpenGerede) {
    dockOpenGerede.addEventListener('click', () => applySplitPercentage(50));
  }

  // Şube İçi "Tam Genişlik" Butonları
  document.querySelectorAll('[data-expand]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-expand');
      if (target === 'bolu') {
        const nextPct = currentBoluPct >= 86 ? 50 : 94;
        applySplitPercentage(nextPct);
        btn.textContent = nextPct >= 86 ? '50/50 Bölünmüş Görünüm ⤡' : 'Tam Genişlik ⤢';
      } else if (target === 'gerede') {
        const nextPct = currentBoluPct <= 14 ? 50 : 6;
        applySplitPercentage(nextPct);
        btn.textContent = nextPct <= 14 ? '50/50 Bölünmüş Görünüm ⤡' : 'Tam Genişlik ⤢';
      }
    });
  });

  // Merkez Ayırıcıyı (Split Divider) Fare ve Dokunmatik ile Sürükleme
  let isResizingStage = false;

  if (splitDivider) {
    splitDivider.addEventListener('pointerdown', (e) => {
      isResizingStage = true;
      dualStage.classList.add('is-resizing');
      splitDivider.setPointerCapture(e.pointerId);
    });

    splitDivider.addEventListener('pointermove', (e) => {
      if (!isResizingStage) return;
      const rect = dualStage.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const pct = (relX / rect.width) * 100;
      applySplitPercentage(pct);
    });

    const endResize = () => {
      if (!isResizingStage) return;
      isResizingStage = false;
      dualStage.classList.remove('is-resizing');
    };

    splitDivider.addEventListener('pointerup', endResize);
    splitDivider.addEventListener('pointercancel', endResize);

    // Çift tıklayınca 50/50 hizala
    splitDivider.addEventListener('dblclick', () => applySplitPercentage(50));

    // Klavye ok tuşları ile erişilebilir kaydırma
    splitDivider.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        applySplitPercentage(currentBoluPct - 5);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        applySplitPercentage(currentBoluPct + 5);
      }
    });
  }

  // Başlangıçta 50/50 uygula
  applySplitPercentage(50);

  // --------------------------------------------------------------------------
  // 2. KAYDIRILABİLİR KATEGORİ ŞERİDİ (SÜRÜKLE-KAYDIR + BÖLÜM GEÇİŞİ)
  // --------------------------------------------------------------------------
  const categoryTrack = document.getElementById('categoryTrack');
  const catScrollLeft = document.getElementById('catScrollLeft');
  const catScrollRight = document.getElementById('catScrollRight');
  const catChips = document.querySelectorAll('.cat-chip');

  if (catScrollLeft && categoryTrack) {
    catScrollLeft.addEventListener('click', () => {
      categoryTrack.scrollBy({ left: -220, behavior: 'smooth' });
    });
  }

  if (catScrollRight && categoryTrack) {
    catScrollRight.addEventListener('click', () => {
      categoryTrack.scrollBy({ left: 220, behavior: 'smooth' });
    });
  }

  // Fare ile Kategori Barını Sürükleyerek Kaydırma
  if (categoryTrack) {
    let isDraggingCat = false;
    let startX = 0;
    let scrollStart = 0;

    categoryTrack.addEventListener('mousedown', (e) => {
      isDraggingCat = true;
      categoryTrack.classList.add('is-dragging');
      startX = e.pageX - categoryTrack.offsetLeft;
      scrollStart = categoryTrack.scrollLeft;
    });

    window.addEventListener('mouseup', () => {
      isDraggingCat = false;
      categoryTrack.classList.remove('is-dragging');
    });

    categoryTrack.addEventListener('mousemove', (e) => {
      if (!isDraggingCat) return;
      e.preventDefault();
      const x = e.pageX - categoryTrack.offsetLeft;
      const walk = (x - startX) * 1.4;
      categoryTrack.scrollLeft = scrollStart - walk;
    });
  }

  // Kategori Seçildiğinde Her İki Şubede (Bolu ve Gerede) İlgili Bölüme Kaydır
  function scrollPaneToSection(pane, targetSectionAttr) {
    if (!pane) return;
    const sec = pane.querySelector(`[data-section="${targetSectionAttr}"]`);
    if (sec) {
      const topPos = sec.offsetTop - 16;
      pane.scrollTo({ top: Math.max(0, topPos), behavior: 'smooth' });
    }
  }

  catChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      catChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');

      const targetSec = chip.getAttribute('data-target');
      if (targetSec) {
        isProgrammaticSync = true;
        scrollPaneToSection(boluPane, targetSec);
        scrollPaneToSection(geredePane, targetSec);
        setTimeout(() => {
          isProgrammaticSync = false;
        }, 700);
      }
    });
  });

  // Hero İçi Hızlı Bölüm Bağlantıları
  document.querySelectorAll('[data-scroll-within]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const paneId = link.getAttribute('data-scroll-within');
      const targetSec = link.getAttribute('data-target-sec');
      const pane = document.getElementById(paneId);
      if (pane && targetSec) {
        scrollPaneToSection(pane, targetSec);
        if (syncScrollToggle && syncScrollToggle.checked) {
          const otherPane = pane === boluPane ? geredePane : boluPane;
          scrollPaneToSection(otherPane, targetSec);
        }
      }
    });
  });

  // --------------------------------------------------------------------------
  // 3. İKİ ŞUBE ARASINDA SENKRONİZE DİKEY KAYDIRMA
  // --------------------------------------------------------------------------
  let activeScrollSource = null;
  let scrollTimeout = null;
  let isProgrammaticSync = false;

  function syncPaneScroll(sourcePane, targetPane) {
    if (!syncScrollToggle || !syncScrollToggle.checked || isProgrammaticSync) return;
    if (sourcePane.classList.contains('is-collapsed') || targetPane.classList.contains('is-collapsed')) return;

    if (activeScrollSource && activeScrollSource !== sourcePane) return;
    activeScrollSource = sourcePane;

    const maxSource = sourcePane.scrollHeight - sourcePane.clientHeight;
    const maxTarget = targetPane.scrollHeight - targetPane.clientHeight;
    if (maxSource > 0 && maxTarget > 0) {
      const ratio = sourcePane.scrollTop / maxSource;
      targetPane.scrollTop = ratio * maxTarget;
    }

    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      activeScrollSource = null;
    }, 90);
  }

  if (boluPane && geredePane) {
    boluPane.addEventListener('scroll', () => syncPaneScroll(boluPane, geredePane), { passive: true });
    geredePane.addEventListener('scroll', () => syncPaneScroll(geredePane, boluPane), { passive: true });
  }

  // --------------------------------------------------------------------------
  // 4. ORTAOKUL & LİSE PROGRAM KATEGORİ FİLTRESİ
  // --------------------------------------------------------------------------
  document.querySelectorAll('[data-branch-level-filter]').forEach((filterGroup) => {
    const branchKey = filterGroup.getAttribute('data-branch-level-filter');
    const programList = document.querySelector(`[data-program-list="${branchKey}"]`);
    const pills = filterGroup.querySelectorAll('.mini-pill');

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');

        const level = pill.getAttribute('data-level');
        if (!programList) return;
        programList.querySelectorAll('[data-level-item]').forEach((card) => {
          const itemLevel = card.getAttribute('data-level-item');
          if (level === 'all' || itemLevel === level) {
            card.classList.remove('is-hidden');
          } else {
            card.classList.add('is-hidden');
          }
        });
      });
    });
  });

  // --------------------------------------------------------------------------
  // 5. TÜRKİYE GENELİ SINAV TAKVİMİ FİLTRESİ (LGS / YKS / BURSLULUK)
  // --------------------------------------------------------------------------
  document.querySelectorAll('[data-exam-filter-group]').forEach((filterBar) => {
    const branchKey = filterBar.getAttribute('data-exam-filter-group');
    const examList = document.querySelector(`[data-exam-list="${branchKey}"]`);
    const tabs = filterBar.querySelectorAll('.exam-tab');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');

        const filter = tab.getAttribute('data-filter');
        if (!examList) return;
        examList.querySelectorAll('[data-exam-type]').forEach((card) => {
          const type = card.getAttribute('data-exam-type');
          if (filter === 'all' || type === filter) {
            card.classList.remove('is-hidden');
          } else {
            card.classList.add('is-hidden');
          }
        });
      });
    });
  });

  // --------------------------------------------------------------------------
  // 6. CANLI GERİ SAYIM SAYACI (SIRADAKİ TÜRKİYE GENELİ SINAV)
  // --------------------------------------------------------------------------
  const targetExamTime = Date.now() + (5 * 24 * 60 * 60 + 18 * 60 * 60 + 42 * 60) * 1000;

  function updateCountdowns() {
    const diff = Math.max(0, targetExamTime - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);

    document.querySelectorAll('[data-cd-days]').forEach((el) => {
      el.textContent = String(days).padStart(2, '0');
    });
    document.querySelectorAll('[data-cd-hours]').forEach((el) => {
      el.textContent = String(hours).padStart(2, '0');
    });
    document.querySelectorAll('[data-cd-mins]').forEach((el) => {
      el.textContent = String(mins).padStart(2, '0');
    });
  }

  updateCountdowns();
  setInterval(updateCountdowns, 30000);

  // --------------------------------------------------------------------------
  // 7. TÜRKİYE GENELİ SINAV BAŞVURU MODALI VE GİRİŞ BELGESİ OLUŞTURMA
  // --------------------------------------------------------------------------
  const examModal = document.getElementById('examModal');
  const closeExamModal = document.getElementById('closeExamModal');
  const btnOpenGlobalExamModal = document.getElementById('btnOpenGlobalExamModal');
  const modalBranchSelect = document.getElementById('modalBranchSelect');
  const modalExamSelect = document.getElementById('modalExamSelect');
  const examRegistrationForm = document.getElementById('examRegistrationForm');
  const examPassTicket = document.getElementById('examPassTicket');

  function openExamRegistrationModal(branchName, examName) {
    if (!examModal) return;
    if (examPassTicket) examPassTicket.hidden = true;

    if (branchName && modalBranchSelect) {
      Array.from(modalBranchSelect.options).forEach((opt) => {
        if (opt.value === branchName) modalBranchSelect.value = branchName;
      });
    }

    if (examName && modalExamSelect) {
      let matched = false;
      Array.from(modalExamSelect.options).forEach((opt) => {
        if (opt.value.toLowerCase().includes(examName.toLowerCase().slice(0, 12))) {
          modalExamSelect.value = opt.value;
          matched = true;
        }
      });
      if (!matched) {
        const customOpt = document.createElement('option');
        customOpt.value = examName;
        customOpt.textContent = examName;
        modalExamSelect.appendChild(customOpt);
        modalExamSelect.value = examName;
      }
    }

    examModal.classList.add('is-open');
    examModal.setAttribute('aria-hidden', 'false');
  }

  function hideExamModal() {
    if (!examModal) return;
    examModal.classList.remove('is-open');
    examModal.setAttribute('aria-hidden', 'true');
  }

  if (btnOpenGlobalExamModal) {
    btnOpenGlobalExamModal.addEventListener('click', () => {
      openExamRegistrationModal('Bolu Merkez VIP Şubesi', null);
    });
  }

  document.querySelectorAll('[data-register-exam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const examName = btn.getAttribute('data-register-exam');
      const branchName = btn.getAttribute('data-exam-branch');
      openExamRegistrationModal(branchName, examName);
    });
  });

  if (closeExamModal) {
    closeExamModal.addEventListener('click', hideExamModal);
  }

  if (examRegistrationForm) {
    examRegistrationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(examRegistrationForm);
      const studentName = formData.get('studentName') || 'Öğrenci';
      const branch = formData.get('branch') || 'Bolu Merkez VIP Şubesi';
      const examName = formData.get('examName') || 'Türkiye Geneli Deneme Sınavı';
      const grade = formData.get('studentGrade') || '';
      const session = formData.get('session') || '';
      const randomCode = 'PA-2026-' + Math.floor(1000 + Math.random() * 9000);

      document.getElementById('ticketName').textContent = String(studentName);
      document.getElementById('ticketBranch').textContent = String(branch);
      document.getElementById('ticketExam').textContent = String(examName);
      document.getElementById('ticketSession').textContent = `${grade} • ${session}`;
      document.getElementById('ticketCode').textContent = randomCode;

      if (examPassTicket) {
        examPassTicket.hidden = false;
        examPassTicket.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  // --------------------------------------------------------------------------
  // 8. ÖRNEK TÜRKİYE GENELİ KARNE MODALI
  // --------------------------------------------------------------------------
  const reportModal = document.getElementById('reportModal');
  const closeReportModal = document.getElementById('closeReportModal');
  const reportModalBranchKicker = document.getElementById('reportModalBranchKicker');

  document.querySelectorAll('[data-open-sample-report]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const branch = btn.getAttribute('data-open-sample-report');
      if (reportModalBranchKicker && branch) {
        reportModalBranchKicker.textContent = `PINAR ALPER VIP AKADEMİ • ${branch.toUpperCase()} ÖLÇME MERKEZİ`;
      }
      if (reportModal) {
        reportModal.classList.add('is-open');
        reportModal.setAttribute('aria-hidden', 'false');
      }
    });
  });

  if (closeReportModal && reportModal) {
    closeReportModal.addEventListener('click', () => {
      reportModal.classList.remove('is-open');
      reportModal.setAttribute('aria-hidden', 'true');
    });
  }

  // Modal Dışına veya ESC Tuşuna Basınca Kapat
  window.addEventListener('click', (e) => {
    if (e.target === examModal) hideExamModal();
    if (e.target === reportModal) {
      reportModal.classList.remove('is-open');
      reportModal.setAttribute('aria-hidden', 'true');
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hideExamModal();
      if (reportModal) {
        reportModal.classList.remove('is-open');
        reportModal.setAttribute('aria-hidden', 'true');
      }
    }
  });

  // --------------------------------------------------------------------------
  // 9. PROGRAM KARTLARINDAN İLETİŞİM FORMUNA HIZLI YÖNLENDİRME & FORM GÖNDERİMİ
  // --------------------------------------------------------------------------
  document.querySelectorAll('[data-open-contact]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const branch = btn.getAttribute('data-open-contact');
      const subject = btn.getAttribute('data-subject');
      const pane = branch === 'bolu' ? boluPane : geredePane;
      scrollPaneToSection(pane, 'sec-iletisim');

      const msgInput = pane.querySelector('textarea[name="message"]');
      if (msgInput && subject) {
        msgInput.value = `${subject} hakkında detaylı bilgi ve randevu talep ediyorum.`;
        msgInput.focus();
      }
    });
  });

  document.querySelectorAll('[data-branch-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const branchName = form.getAttribute('data-branch-form');
      const feedback = form.querySelector('.form-feedback');
      const nameVal = form.querySelector('input[name="fullName"]')?.value || 'Sayın Velimiz / Öğrencimiz';
      if (feedback) {
        feedback.textContent = `✓ Teşekkürler ${nameVal}! ${branchName} akademik danışmanımız en kısa sürede sizi arayacaktır.`;
      }
      form.reset();
    });
  });
});
