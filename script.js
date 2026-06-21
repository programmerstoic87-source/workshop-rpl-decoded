(function () {
  // Helper to get initials
  function getInitials(name) {
    if (!name) return '';
    var parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0] ? parts[0].substring(0, 2).toUpperCase() : '';
  }

  // Floating Toast Notification
  function showToast(message) {
    var container = document.getElementById('toastContainer');
    if (!container) return;
    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = '<span class="toast-icon">✨</span><span>' + message + '</span>';
    container.appendChild(toast);
    setTimeout(function () {
      toast.classList.add('show');
    }, 50);
    setTimeout(function () {
      toast.classList.remove('show');
      setTimeout(function () {
        toast.remove();
      }, 300);
    }, 3000);
  }

  // ── Prompt Builders ──
  function getEasyPrompt() {
    var name = document.getElementById('easyName').value || '[NAMA_KAMU]';
    var school = document.getElementById('easySchool').value || '[NAMA_SEKOLAH]';
    var className = document.getElementById('easyClass').value || '[KELAS]';
    var quote = document.getElementById('easyQuote').value || '[QUOTE_KAMU]';
    var h1 = document.getElementById('easyHobby1').value || '[HOBI_1]';
    var h2 = document.getElementById('easyHobby2').value || '[HOBI_2]';
    var h3 = document.getElementById('easyHobby3').value || '[HOBI_3]';
    var color = document.getElementById('easyColor').value || 'ungu ke biru';

    return "Buatkan saya 1 file HTML lengkap (HTML, CSS, dan JavaScript digabung dalam satu file, tanpa file terpisah) untuk membuat Kartu Identitas (ID Card) digital dengan kriteria:\n\n" +
      "- Desain modern dengan efek gradient warna [" + color + "]\n" +
      "- Ada efek hover atau animasi flip saat kartu disentuh/diklik\n" +
      "- Berisi: nama \"" + name + "\", asal sekolah \"" + school + "\", kelas/jurusan \"" + className + "\", foto profil (pakai placeholder bulat berisi inisial nama kalau tidak ada foto), dan satu quote/motto pribadi \"" + quote + "\"\n" +
      "- Tambahkan 3 ikon kecil untuk hobi/minat: " + h1 + ", " + h2 + ", " + h3 + "\n" +
      "- Pakai font modern dari Google Fonts (misal Poppins atau Inter)\n" +
      "- Layout center di tengah halaman, rapi dan proporsional\n" +
      "- Beri comment singkat di kode supaya mudah aku edit sendiri nanti\n" +
      "- Output HANYA kode HTML lengkapnya saja dalam satu blok kode, tanpa basa-basi atau penjelasan tambahan";
  }

  function getMediumPrompt() {
    var name = document.getElementById('mediumName').value || '[NAMA_KAMU]';
    var tagline = document.getElementById('mediumTagline').value || '[TAGLINE]';
    var bio = document.getElementById('mediumBio').value || '[CERITA_SINGKAT]';
    var s1 = document.getElementById('mediumSkill1').value || '[SKILL_1]';
    var s2 = document.getElementById('mediumSkill2').value || '[SKILL_2]';
    var s3 = document.getElementById('mediumSkill3').value || '[SKILL_3]';
    var s4 = document.getElementById('mediumSkill4').value || '[SKILL_4]';
    var p1 = document.getElementById('mediumProj1').value || '[PROJECT_1]';
    var p2 = document.getElementById('mediumProj2').value || '[PROJECT_2]';
    var link = document.getElementById('mediumLink').value || '[LINK_SOSMED]';
    var color = document.getElementById('mediumColor').value || 'dark mode dengan aksen neon';

    return "Buatkan saya 1 file HTML lengkap (HTML, CSS, dan JavaScript digabung dalam satu file, tanpa file terpisah) untuk website portofolio pribadi 1 halaman (one page), dengan struktur:\n\n" +
      "1. Hero Section — nama besar \"" + name + "\" + tagline \"" + tagline + "\" + tombol scroll ke bawah\n" +
      "2. About Me — foto/avatar placeholder + paragraf singkat tentang diriku: \"" + bio + "\"\n" +
      "3. Skills — minimal 4 skill ditampilkan dalam bentuk progress bar atau badge: " + s1 + ", " + s2 + ", " + s3 + ", " + s4 + "\n" +
      "4. Projects — minimal 2 kartu project (judul, deskripsi singkat, tombol \"Lihat Detail\" boleh dummy link): " + p1 + ", " + p2 + "\n" +
      "5. Contact — form sederhana (nama, email, pesan) + link sosial media: " + link + "\n\n" +
      "Kriteria tambahan:\n" +
      "- Smooth scroll antar section\n" +
      "- Animasi fade-in saat scroll (scroll reveal)\n" +
      "- Tema warna: " + color + "\n" +
      "- Responsive untuk tampilan mobile\n" +
      "- Beri comment singkat di tiap section kode supaya mudah aku edit sendiri\n" +
      "- Output HANYA kode HTML lengkapnya saja dalam satu blok kode, tanpa basa-basi atau penjelasan tambahan";
  }

  function getHardPrompt() {
    var name = document.getElementById('hardName').value || '[NAMA_KAMU]';
    var initials = document.getElementById('hardInitials').value || '[NAMA/INISIAL]';
    var r1 = document.getElementById('hardRole1').value || '[ROLE_1]';
    var r2 = document.getElementById('hardRole2').value || '[ROLE_2]';
    var r3 = document.getElementById('hardRole3').value || '[ROLE_3]';
    var bio = document.getElementById('hardBio').value || '[BIO_SINGKAT]';
    var skills = document.getElementById('hardSkills').value || '[DAFTAR_SKILL]';
    var color = document.getElementById('hardColor').value || 'cyan ke purple';

    return "Kamu adalah seorang Senior Software Engineer dan UI/UX Designer dengan 10 tahun pengalaman, sangat detail, dan selalu memperhatikan estetika modern di setiap project.\n\n" +
      "Tugas kamu: buatkan 1 file HTML lengkap (HTML, CSS, dan JavaScript digabung dalam satu file, tanpa dependency eksternal kecuali Google Fonts dan ikon dari CDN seperti Font Awesome/Lucide) untuk website portofolio profesional 1 halaman dengan struktur berikut:\n\n" +
      "1. Navbar fixed dengan logo \"" + initials + "\" dan menu navigasi smooth scroll\n" +
      "2. Hero Section dengan efek typing text bergantian untuk peran: \"" + r1 + "\", \"" + r2 + "\", \"" + r3 + "\"\n" +
      "3. About Me — layout 2 kolom (foto/avatar + bio singkat): \"" + bio + "\"\n" +
      "4. Skills — grid card dengan ikon, minimal 6 skill: " + skills + "\n" +
      "5. Projects — grid dengan filter kategori (misal: Semua, Web, Mobile, AI), minimal 3 dummy project: [PROJECT_1], [PROJECT_2], [PROJECT_3]\n" +
      "6. Quote/testimonial singkat (opsional): \"[QUOTE]\"\n" +
      "7. Contact — form dengan validasi sederhana via JavaScript (cek field kosong)\n" +
      "8. Footer dengan link sosial media: [LINK_SOSMED]\n\n" +
      "Kriteria teknis & estetika:\n" +
      "- Dark mode sebagai default, dengan toggle ke light mode (simpan preferensi di localStorage)\n" +
      "- Animasi scroll reveal yang halus (pakai Intersection Observer, hindari library eksternal berat)\n" +
      "- Gradient aksen warna: [" + color + "]\n" +
      "- Fully responsive (mobile-first)\n" +
      "- Kode rapi, terstruktur, dan diberi comment di setiap section supaya mudah aku edit\n\n" +
      "PENTING: Berikan HANYA kode HTML lengkapnya saja dalam satu blok kode, tanpa basa-basi, tanpa penjelasan sebelum maupun sesudah kode.";
  }

  // Shared state for copy functionality
  var prompts = {
    easy: '',
    medium: '',
    hard: ''
  };

  // ── Updates and Event Listeners ──

  // Easy
  function updateEasy() {
    var pText = getEasyPrompt();
    prompts.easy = pText;
    var el = document.getElementById('promptEasy');
    if (el) el.textContent = pText;

    var nameVal = document.getElementById('easyName').value;
    var schoolVal = document.getElementById('easySchool').value;
    var classVal = document.getElementById('easyClass').value;
    var quoteVal = document.getElementById('easyQuote').value;
    var h1 = document.getElementById('easyHobby1').value;
    var h2 = document.getElementById('easyHobby2').value;
    var h3 = document.getElementById('easyHobby3').value;
    var colorVal = document.getElementById('easyColor').value;

    document.getElementById('easyPreviewAvatar').textContent = getInitials(nameVal) || 'LK';
    document.getElementById('easyPreviewName').textContent = nameVal || 'Nama Lengkap';
    document.getElementById('easyPreviewSchool').textContent = (schoolVal || 'SMK Contoh') + ' · ' + (classVal || 'XII RPL');
    document.getElementById('easyPreviewQuote').textContent = quoteVal ? '"' + quoteVal + '"' : '"Belajar coding itu seru!"';

    var hobbiesHtml = '';
    if (h1) hobbiesHtml += '<span>' + h1 + '</span>';
    if (h2) hobbiesHtml += '<span>' + h2 + '</span>';
    if (h3) hobbiesHtml += '<span>' + h3 + '</span>';
    document.getElementById('easyPreviewHobbies').innerHTML = hobbiesHtml || '<span>🎮 Game</span><span>🎵 Musik</span>';

    var cardFront = document.getElementById('easyCardFront');
    var cardBack = document.getElementById('easyCardBack');
    var gradient = 'linear-gradient(135deg, #7B2FBE 0%, #2563eb 100%)';
    var gradientBack = 'linear-gradient(135deg, #2563eb 0%, #7B2FBE 100%)';

    switch (colorVal) {
      case 'cyan ke biru':
        gradient = 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)';
        gradientBack = 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)';
        break;
      case 'sunset orange ke merah':
        gradient = 'linear-gradient(135deg, #f97316 0%, #ef4444 100%)';
        gradientBack = 'linear-gradient(135deg, #ef4444 0%, #f97316 100%)';
        break;
      case 'emerald green ke teal':
        gradient = 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)';
        gradientBack = 'linear-gradient(135deg, #14b8a6 0%, #10b981 100%)';
        break;
      case 'dark gold ke coklat':
        gradient = 'linear-gradient(135deg, #d97706 0%, #78350f 100%)';
        gradientBack = 'linear-gradient(135deg, #78350f 0%, #d97706 100%)';
        break;
    }
    if (cardFront) cardFront.style.background = gradient;
    if (cardBack) cardBack.style.background = gradientBack;
  }

  // Medium
  function updateMedium() {
    var pText = getMediumPrompt();
    prompts.medium = pText;
    var el = document.getElementById('promptMedium');
    if (el) el.textContent = pText;

    var nameVal = document.getElementById('mediumName').value;
    var taglineVal = document.getElementById('mediumTagline').value;
    var bioVal = document.getElementById('mediumBio').value;
    var s1 = document.getElementById('mediumSkill1').value;
    var s2 = document.getElementById('mediumSkill2').value;
    var s3 = document.getElementById('mediumSkill3').value;
    var s4 = document.getElementById('mediumSkill4').value;
    var p1 = document.getElementById('mediumProj1').value;
    var p2 = document.getElementById('mediumProj2').value;
    var linkVal = document.getElementById('mediumLink').value;
    var colorVal = document.getElementById('mediumColor').value;

    document.getElementById('mediumPreviewAvatar').textContent = getInitials(nameVal) || 'NK';
    document.getElementById('mediumPreviewName').textContent = nameVal || 'Nama Kamu';
    document.getElementById('mediumPreviewTagline').textContent = taglineVal || 'Calon Software Engineer';
    document.getElementById('mediumPreviewBio').textContent = bioVal || '';

    var skillsHtml = '';
    if (s1) skillsHtml += '<span class="skill-badge">' + s1 + '</span>';
    if (s2) skillsHtml += '<span class="skill-badge">' + s2 + '</span>';
    if (s3) skillsHtml += '<span class="skill-badge">' + s3 + '</span>';
    if (s4) skillsHtml += '<span class="skill-badge">' + s4 + '</span>';
    document.getElementById('mediumPreviewSkills').innerHTML = skillsHtml || '<span class="skill-badge">HTML</span>';

    document.getElementById('mediumPreviewProj1').textContent = p1 || 'Project 1';
    document.getElementById('mediumPreviewProj2').textContent = p2 || 'Project 2';
    
    var linkBtn = document.getElementById('mediumPreviewLink');
    if (linkBtn) linkBtn.textContent = linkVal || 'Kirim Pesan';

    // Theme preview mapping
    var scrollContainer = document.getElementById('mediumPreviewScroll');
    if (scrollContainer) {
      var badgeElements = scrollContainer.querySelectorAll('.skill-badge');
      scrollContainer.style.background = '';
      scrollContainer.style.color = '';
      if (linkBtn) {
        linkBtn.style.background = '';
        linkBtn.style.color = '';
      }

      if (colorVal.indexOf('light mode') !== -1) {
        scrollContainer.style.background = '#f8fafc';
        scrollContainer.style.color = '#0f172a';
        if (linkBtn) {
          linkBtn.style.background = '#2563eb';
          linkBtn.style.color = '#ffffff';
        }
        badgeElements.forEach(function(badge) {
          badge.style.borderColor = 'rgba(37, 99, 235, 0.4)';
          badge.style.background = 'rgba(37, 99, 235, 0.1)';
          badge.style.color = '#2563eb';
        });
      } else {
        scrollContainer.style.background = '#0a0a16';
        scrollContainer.style.color = '#ffffff';
        var accentColor = '#52E8FF';
        var accentBg = 'rgba(82, 232, 255, 0.1)';
        var accentBorder = 'rgba(82, 232, 255, 0.4)';
        var btnBg = 'linear-gradient(135deg, #977DFF 0%, #52E8FF 100%)';
        if (colorVal.indexOf('neon purple') !== -1) {
          accentColor = '#a855f7';
          accentBg = 'rgba(168, 85, 247, 0.1)';
          accentBorder = 'rgba(168, 85, 247, 0.4)';
          btnBg = 'linear-gradient(135deg, #a855f7 0%, #6366f1 100%)';
        } else if (colorVal.indexOf('kuning') !== -1) {
          accentColor = '#eab308';
          accentBg = 'rgba(234, 179, 8, 0.1)';
          accentBorder = 'rgba(234, 179, 8, 0.4)';
          btnBg = 'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)';
        }
        if (linkBtn) {
          linkBtn.style.background = btnBg;
          linkBtn.style.color = '#0D0D1F';
        }
        badgeElements.forEach(function(badge) {
          badge.style.borderColor = accentBorder;
          badge.style.background = accentBg;
          badge.style.color = accentColor;
        });
      }
    }
  }

  // Hard
  function updateHard() {
    var pText = getHardPrompt();
    prompts.hard = pText;
    var el = document.getElementById('promptHard');
    if (el) el.textContent = pText;

    var nameVal = document.getElementById('hardName').value;
    var logoVal = document.getElementById('hardInitials').value;
    var r1 = document.getElementById('hardRole1').value;
    var r2 = document.getElementById('hardRole2').value;
    var r3 = document.getElementById('hardRole3').value;
    var bioVal = document.getElementById('hardBio').value;
    var skillsVal = document.getElementById('hardSkills').value;
    var colorVal = document.getElementById('hardColor').value;

    document.getElementById('hardPreviewLogo').textContent = logoVal || 'NK.';
    document.getElementById('hardPreviewAvatar').textContent = getInitials(nameVal) || 'NK';
    document.getElementById('hardPreviewName').textContent = nameVal || 'Nama Kamu';
    document.getElementById('hardPreviewTagline').textContent = r1 || 'Calon Software Engineer';
    document.getElementById('hardPreviewTyping').textContent = '< ' + (r1 || 'Software Engineer') + ' / >';
    document.getElementById('hardPreviewBio').textContent = bioVal || '';

    // Skills badges rendering
    var skillsArr = skillsVal.split(',');
    var skillsHtml = '';
    skillsArr.forEach(function (s) {
      s = s.trim();
      if (s) {
        skillsHtml += '<span class="skill-badge">' + s + '</span>';
      }
    });
    document.getElementById('hardPreviewSkills').innerHTML = skillsHtml || '<span class="skill-badge">HTML</span>';

    // Gradient rendering based on selection
    var logoEl = document.getElementById('hardPreviewLogo');
    var nameEl = document.getElementById('hardPreviewName');
    var typingEl = document.getElementById('hardPreviewTyping');
    var avatarEl = document.getElementById('hardPreviewAvatar');
    
    var container = document.getElementById('miniPortfolioHard');
    var isLight = container && container.classList.contains('light-theme');

    var textGradient = 'linear-gradient(135deg, #977DFF 0%, #52E8FF 100%)';
    var typingColor = isLight ? '#7B2FBE' : '#52E8FF';
    var badgeColor = isLight ? '#7B2FBE' : '#52E8FF';
    var badgeBg = isLight ? 'rgba(123, 47, 190, 0.08)' : 'rgba(82, 232, 255, 0.1)';
    var badgeBorder = isLight ? 'rgba(123, 47, 190, 0.25)' : 'rgba(82, 232, 255, 0.4)';

    switch (colorVal) {
      case 'emerald ke teal':
        textGradient = 'linear-gradient(135deg, #34d399 0%, #0d9488 100%)';
        typingColor = isLight ? '#0d9488' : '#34d399';
        badgeColor = isLight ? '#0d9488' : '#34d399';
        badgeBg = isLight ? 'rgba(13, 148, 136, 0.08)' : 'rgba(52, 211, 153, 0.1)';
        badgeBorder = isLight ? 'rgba(13, 148, 136, 0.25)' : 'rgba(52, 211, 153, 0.4)';
        break;
      case 'orange ke red':
        textGradient = 'linear-gradient(135deg, #fb923c 0%, #ef4444 100%)';
        typingColor = isLight ? '#ef4444' : '#fb923c';
        badgeColor = isLight ? '#ef4444' : '#fb923c';
        badgeBg = isLight ? 'rgba(239, 68, 68, 0.08)' : 'rgba(251, 146, 60, 0.1)';
        badgeBorder = isLight ? 'rgba(239, 68, 68, 0.25)' : 'rgba(251, 146, 60, 0.4)';
        break;
      case 'blue ke indigo':
        textGradient = 'linear-gradient(135deg, #60a5fa 0%, #4f46e5 100%)';
        typingColor = isLight ? '#4f46e5' : '#60a5fa';
        badgeColor = isLight ? '#2563eb' : '#60a5fa';
        badgeBg = isLight ? 'rgba(37, 99, 235, 0.08)' : 'rgba(96, 165, 250, 0.1)';
        badgeBorder = isLight ? 'rgba(37, 99, 235, 0.25)' : 'rgba(96, 165, 250, 0.4)';
        break;
    }

    if (logoEl) logoEl.style.backgroundImage = textGradient;
    if (nameEl) nameEl.style.backgroundImage = textGradient;
    if (avatarEl) avatarEl.style.background = textGradient;
    if (typingEl) typingEl.style.color = typingColor;

    var badgeElements = document.querySelectorAll('#hardPreviewSkills .skill-badge');
    badgeElements.forEach(function(badge) {
      badge.style.color = badgeColor;
      badge.style.background = badgeBg;
      badge.style.borderColor = badgeBorder;
    });
  }

  // Attach input listeners (both input and change for select tags)
  var easyInputs = ['easyName', 'easySchool', 'easyClass', 'easyQuote', 'easyHobby1', 'easyHobby2', 'easyHobby3', 'easyColor'];
  easyInputs.forEach(function (id) {
    var el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', updateEasy);
      el.addEventListener('change', updateEasy);
    }
  });

  var mediumInputs = ['mediumName', 'mediumTagline', 'mediumBio', 'mediumSkill1', 'mediumSkill2', 'mediumSkill3', 'mediumSkill4', 'mediumProj1', 'mediumProj2', 'mediumLink', 'mediumColor'];
  mediumInputs.forEach(function (id) {
    var el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', updateMedium);
      el.addEventListener('change', updateMedium);
    }
  });

  var hardInputs = ['hardName', 'hardInitials', 'hardRole1', 'hardRole2', 'hardRole3', 'hardBio', 'hardSkills', 'hardColor'];
  hardInputs.forEach(function (id) {
    var el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', updateHard);
      el.addEventListener('change', updateHard);
    }
  });

  // Run updates once at startup to populate values
  updateEasy();
  updateMedium();
  updateHard();

  // ── Setup Click: Generate = Copy Prompt to Clipboard Only ──
  function setupGenerateAction(buttonId, level, aiName) {
    var btn = document.getElementById(buttonId);
    if (!btn) return;
    btn.addEventListener('click', function () {
      // Refresh the corresponding level prompt
      if (level === 'easy') updateEasy();
      else if (level === 'medium') updateMedium();
      else if (level === 'hard') updateHard();

      var text = prompts[level];
      if (!text) return;

      // Copy text to clipboard only — user pastes manually into AI
      var doAfterCopy = function(success) {
        if (success) {
          btn.querySelector('span').textContent = '✅ Prompt Tersalin!';
          showToast('✅ Prompt berhasil disalin! Sekarang buka ' + aiName + ' dan tempel (Ctrl+V).');
        } else {
          showToast('⚠️ Gagal menyalin otomatis — silakan klik "Salin Prompt" di bawah.');
        }
        setTimeout(function () {
          btn.querySelector('span').textContent = btn.getAttribute('data-level') === 'hard'
            ? '🪄 Generate & Buka Claude'
            : '🪄 Generate & Buka Gemini';
        }, 2500);
      };

      navigator.clipboard.writeText(text).then(function () {
        doAfterCopy(true);
      }).catch(function () {
        // Fallback
        var textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        var ok = false;
        try { document.execCommand('copy'); ok = true; } catch (_) {}
        document.body.removeChild(textarea);
        doAfterCopy(ok);
      });
    });
  }

  setupGenerateAction('btnGenerateEasy', 'easy', 'Gemini');
  setupGenerateAction('btnGenerateMedium', 'medium', 'Gemini');
  setupGenerateAction('btnGenerateHard', 'hard', 'Claude');

  // ── Easy ID Card Flip Trigger ──
  var idCard = document.getElementById('idCard');
  if (idCard) {
    idCard.addEventListener('click', function () {
      var inner = document.getElementById('idCardInner');
      if (inner) inner.classList.toggle('flipped');
    });
  }

  // ── Hard Preview Dark/Light Toggle ──
  var hardThemeToggle = document.getElementById('hardThemeToggle');
  if (hardThemeToggle) {
    hardThemeToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var container = document.getElementById('miniPortfolioHard');
      if (container) {
        container.classList.toggle('light-theme');
        if (container.classList.contains('light-theme')) {
          this.textContent = '☀️';
        } else {
          this.textContent = '🌙';
        }
        updateHard();
      }
    });
  }

  // ── Hard Preview Project Filters ──
  var hardFilterBar = document.getElementById('hardFilterBar');
  if (hardFilterBar) {
    hardFilterBar.addEventListener('click', function (e) {
      var tab = e.target.closest('span');
      if (!tab) return;
      
      var activeTab = hardFilterBar.querySelector('.filter-active');
      if (activeTab) {
        activeTab.className = 'filter-inactive';
      }
      tab.className = 'filter-active';

      var filterValue = tab.getAttribute('data-filter');
      var projects = document.querySelectorAll('#hardProjectGrid .mp-project-card');
      projects.forEach(function (proj) {
        var cat = proj.getAttribute('data-category');
        if (filterValue === 'all' || cat === filterValue) {
          proj.classList.remove('hidden');
        } else {
          proj.classList.add('hidden');
        }
      });
    });
  }

  // ── Scroll Reveal (Intersection Observer) ──
  var revealEls = document.querySelectorAll('.level-card');
  revealEls.forEach(function (el) {
    el.classList.add('rpl-reveal');
  });

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('rpl-reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach(function (el) {
    observer.observe(el);
  });

  // ── Smooth Scroll ──
  document.getElementById('levelButtons').addEventListener('click', function (e) {
    var btn = e.target.closest('.btn-level');
    if (!btn) return;
    var targetId = btn.getAttribute('data-target');
    var targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  // ── Copy Buttons ──
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', async function () {
      var key = btn.getAttribute('data-prompt');
      var text = prompts[key];
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = '✅ Tersalin!';
        btn.classList.add('copied');
        setTimeout(function () {
          btn.textContent = '📋 Salin Prompt';
          btn.classList.remove('copied');
        }, 2000);
      } catch (_) {
        // fallback
      }
    });
  });
})();
