document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const navLinks = Array.from(document.querySelectorAll(".nav-link, .mobile-nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  // تغيير شفافية الشريط العلوي عند التمرير
  function updateHeaderState() {
    if (window.scrollY > 24) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }
  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  // قائمة الجوال
  function closeMobileMenu() {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "فتح القائمة");
    mobileDrawer.classList.remove("open");
    mobileDrawer.setAttribute("aria-hidden", "true");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeMobileMenu();
    } else {
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "إغلاق القائمة");
      mobileDrawer.classList.add("open");
      mobileDrawer.setAttribute("aria-hidden", "false");
    }
  });

  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  // تمييز القسم النشط في شريط التنقل
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("active", isMatch);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
  );
  sections.forEach((sec) => sectionObserver.observe(sec));

  // ظهور العناصر بانسيابية عند التمرير
  const revealItems = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );
  revealItems.forEach((item) => revealObserver.observe(item));

  // تحريك أشرطة المهارات
  const skillFills = document.querySelectorAll(".skill-bar-fill");
  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target;
        const level = target.getAttribute("data-level") || "85%";
        target.style.width = level;
        observer.unobserve(target);
      });
    },
    { threshold: 0.25 }
  );
  skillFills.forEach((fill) => skillObserver.observe(fill));

  // تصفية المشاريع
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const cats = (card.getAttribute("data-categories") || "").split(" ");
        const show = filter === "all" || cats.includes(filter);
        card.classList.toggle("hidden-card", !show);
      });
    });
  });

  // نافذة تكبير الشهادات
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxClose = document.getElementById("lightbox-close");

  document.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.getAttribute("data-lightbox-src");
      const title = btn.getAttribute("data-lightbox-title") || "عرض الشهادة";
      lightboxImg.src = src;
      lightboxImg.alt = title;
      lightboxTitle.textContent = title;
      lightboxModal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  function closeLightbox() {
    lightboxModal.hidden = true;
    document.body.style.overflow = "";
  }
  lightboxClose.addEventListener("click", closeLightbox);
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // بيانات تفاصيل المشاريع
  const projectsData = {
    study: {
      title: "مساعد دراسي ذكي",
      img: "assets/project-smart-study.jpg",
      desc: "تطبيق هاتف مبتكر مصمم لمساعدة الطلاب على الفهم السريع وتلخيص المحتوى الدراسي وتنظيم خطط المذاكرة اليومية باستخدام قدرات الذكاء الاصطناعي ومعالجة اللغة العربية.",
      features: [
        "تلخيص فوري للمحاضرات والملاحظات النصية الطويلة.",
        "محادثة تفاعلية ذكية للإجابة عن الأسئلة الدراسية بالعربية.",
        "جداول مراجعة ذكية تتكيف مع وقت الطالب وأولوياته.",
        "واجهة داكنة مريحة للقراءة الليلية مع دعم كامل للاتجاه من اليمين إلى اليسار."
      ],
      tags: ["فلاتر", "دارت", "الذكاء الاصطناعي", "معالجة اللغة"]
    },
    health: {
      title: "راصد الصحة واللياقة",
      img: "assets/project-health-tracker.jpg",
      desc: "تطبيق متكامل لتتبع العادات الصحية والنشاط اليومي بأسلوب بصري أنيق، يمنح المستخدم قراءة واضحة لتقدمه الأسبوعي وتذكيرات ذكية تدعم الاستمرارية.",
      features: [
        "حلقات تقدم تفاعلية لمتابعة الحركة اليومية وشرب الماء.",
        "رسوم بيانية هادئة ومبسطة لمراقبة التحسن الأسبوعي.",
        "تخزين محلي سريع يضمن عمل التطبيق حتى دون اتصال بالإنترنت.",
        "تصميم متجاوب يناسب مختلف أحجام الشاشات."
      ],
      tags: ["فلاتر", "دارت", "تصميم واجهات", "قواعد بيانات"]
    },
    analyzer: {
      title: "محلل وقارئ النصوص الذكي",
      img: "assets/project-text-analyzer.jpg",
      desc: "أداة عملية تساعد على فحص النصوص والمقالات الطويلة واستخلاص الأفكار الرئيسة وتبسيط المصطلحات التقنية بسرعة عالية وبدقة موثوقة.",
      features: [
        "استخراج تلقائي للنقاط الأساسية من النصوص والوثائق.",
        "تبسيط المفاهيم التقنية إلى شروح عربية واضحة ومختصرة.",
        "مؤشرات مسح بصرية حديثة وانتقالات سلسة بين البطاقات.",
        "بنية برمجية منظمة تسهل ربط الواجهات البرمجية الذكية."
      ],
      tags: ["الذكاء الاصطناعي", "فلاتر", "معالجة اللغة", "واجهات برمجية"]
    },
    tasks: {
      title: "مدير المهام والأولويات",
      img: "assets/project-task-manager.jpg",
      desc: "تطبيق إنتاجية مصمم للمطورين والطلاب لإدارة المهام اليومية والمشاريع المتعددة بوضوح، مع تقسيم ذكي للأولويات وتجربة استخدام سريعة وخالية من التشتيت.",
      features: [
        "تنظيم المهام حسب الأولوية والتقدم بخط زمني مرن.",
        "إدارة حالة فعالة تضمن استجابة فورية عند إضافة وتحديث المهام.",
        "تقويم مبسط لمتابعة الإنجازات اليومية والأسبوعية.",
        "واجهة داكنة أنيقة بلمسات زمردية تعزز التركيز."
      ],
      tags: ["فلاتر", "دارت", "تصميم واجهات", "إدارة الحالة"]
    }
  };

  const projectModal = document.getElementById("project-modal");
  const projectModalTitle = document.getElementById("project-modal-title");
  const projectModalImg = document.getElementById("project-modal-img");
  const projectModalDesc = document.getElementById("project-modal-desc");
  const projectModalFeatures = document.getElementById("project-modal-features");
  const projectModalTags = document.getElementById("project-modal-tags");
  const projectModalClose = document.getElementById("project-modal-close");

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-project");
      const data = projectsData[key];
      if (!data) return;

      projectModalTitle.textContent = data.title;
      projectModalImg.src = data.img;
      projectModalImg.alt = data.title;
      projectModalDesc.textContent = data.desc;

      projectModalFeatures.innerHTML = "";
      data.features.forEach((feat) => {
        const li = document.createElement("li");
        li.textContent = feat;
        projectModalFeatures.appendChild(li);
      });

      projectModalTags.innerHTML = "";
      data.tags.forEach((tagText) => {
        const span = document.createElement("span");
        span.className = "tag";
        span.textContent = tagText;
        projectModalTags.appendChild(span);
      });

      projectModal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  function closeProjectModal() {
    projectModal.hidden = true;
    document.body.style.overflow = "";
  }
  projectModalClose.addEventListener("click", closeProjectModal);
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!lightboxModal.hidden) closeLightbox();
      if (!projectModal.hidden) closeProjectModal();
      closeMobileMenu();
    }
  });

  // تفاعل أزرار قنوات التواصل
  document.querySelectorAll(".social-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const channel = btn.getAttribute("data-channel");
      const subjectInput = document.getElementById("sender-subject");
      if (subjectInput && !subjectInput.value.trim()) {
        subjectInput.value = `تواصل عبر ${channel}`;
      }
      showToast(`يمكنك إرسال رسالتك عبر النموذج للتواصل عبر ${channel}`);
    });
  });

  // إرسال نموذج التواصل مع تحقق عربي
  const contactForm = document.getElementById("contact-form");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const email = document.getElementById("sender-email").value.trim();
    const subject = document.getElementById("sender-subject").value.trim();
    const message = document.getElementById("sender-message").value.trim();

    if (!name || !email || !subject || !message) {
      showToast("يرجى تعبئة جميع الحقول المطلوبة قبل الإرسال.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast("يرجى إدخال بريد إلكتروني صحيح.");
      return;
    }

    contactForm.reset();
    showToast(`شكراً لك يا ${name}، تم تجهيز رسالتك بنجاح!`);
  });
});
