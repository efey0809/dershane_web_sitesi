/* ==========================================================================
   PINAR ALPER VIP AKADEMİ — KAYAR ŞUBE GEÇİŞ & ETKİLEŞİM MOTORU (v2)
   Sol: Bolu Merkez VIP Şubesi (Siyah & Altın)
   Sağ: Gerede VIP Şubesi (Beyaz & Siyah)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const headerMonoImg = document.getElementById('headerMonoImg');
  const slideBolu = document.getElementById('slideBolu');
  const slideGerede = document.getElementById('slideGerede');
  const brandHomeLink = document.getElementById('brandHomeLink');

  let activeBranch = 'bolu';

  // --------------------------------------------------------------------------
  // 1. SOL (BOLU) <-> SAĞ (GEREDE) TEMİZ KAYMA ANİMASYONU İLE ŞUBE GEÇİŞİ
  // --------------------------------------------------------------------------
  function switchBranch(targetBranch) {
    if (targetBranch !== 'bolu' && targetBranch !== 'gerede') return;
    activeBranch = targetBranch;

    body.setAttribute('data-active-branch', targetBranch);

    // Üst bardaki monogram ikonunu aktif temaya göre güncelle
    if (headerMonoImg) {
      headerMonoImg.src =
        targetBranch === 'bolu'
          ? 'assets/monogram-gold.svg'
          : 'assets/monogram-black.svg';
    }

    // Kategori barındaki aktif sekme durumunu güncelle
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
  // 4. TÜRKİYE GENELİ SINAV BAŞVURU MODALI
  // --------------------------------------------------------------------------
  const examModal = document.getElementById('examModal');
  const closeExamModal = document.getElementById('closeExamModal');
  const modalBranchSelect = document.getElementById('modalBranchSelect');
  const modalExamSelect = document.getElementById('modalExamSelect');
  const examRegistrationForm = document.getElementById('examRegistrationForm');
  const examPassTicket = document.getElementById('examPassTicket');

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
    examRegistrationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(examRegistrationForm);
      const code = 'PA-2026-' + Math.floor(1000 + Math.random() * 9000);

      document.getElementById('ticketName').textContent = String(data.get('studentName') || '-');
      document.getElementById('ticketBranch').textContent = String(data.get('branch') || '-');
      document.getElementById('ticketExam').textContent = String(data.get('examName') || '-');
      document.getElementById('ticketCode').textContent = code;

      if (examPassTicket) examPassTicket.hidden = false;
    });
  }

  // --------------------------------------------------------------------------
  // 5. İLETİŞİM & RANDEVU FORMU GÖNDERİMİ
  // --------------------------------------------------------------------------
  document.querySelectorAll('[data-contact-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const branchName = form.getAttribute('data-contact-form');
      const statusEl = form.querySelector('.form-status');
      const nameVal = form.querySelector('input[name="fullName"]')?.value || '';

      if (statusEl) {
        statusEl.textContent = `✓ Teşekkürler ${nameVal}! ${branchName} eğitim danışmanımız en kısa sürede sizi arayacaktır.`;
      }
      form.reset();
    });
  });
});
