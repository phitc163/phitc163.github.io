(function () {
  const DATA = window.PORTFOLIO_DATA;

  const state = {
    filter: 'all',
    topic: null,
    query: '',
    collapsed: {
      journal: false,
      conference: false
    }
  };

  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('flex');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('hidden');
      toast.classList.remove('flex');
    }, 2400);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(successMsg);
      }).catch(() => {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (e) {
      showToast('Could not copy automatically');
    }
    document.body.removeChild(area);
  }

  function initAvatar() {
    const img = document.getElementById('profile-avatar-img');
    const fallback = document.getElementById('profile-avatar-fallback');
    if (!img || !fallback) return;

    const src = DATA.profile.avatarPath;
    if (!src) return;

    img.addEventListener('load', () => {
      img.classList.remove('hidden');
      fallback.classList.add('hidden');
    });
    img.addEventListener('error', () => {
      img.classList.add('hidden');
      fallback.classList.remove('hidden');
    });
    img.src = src;
  }

  function renderDynamicStats() {
    const totalPubs = DATA.publications.length;
    const journalCount = DATA.publications.filter((p) => p.type === 'journal').length;
    const confCount = DATA.publications.filter((p) => p.type === 'conference').length;
    const q1Count = DATA.publications.filter((p) => p.isQ1).length;

    const statTotal = document.getElementById('stat-total-pubs');
    const statQ1 = document.getElementById('stat-q1-pubs');
    const heroPubBtn = document.getElementById('hero-pub-count');
    const btnAll = document.getElementById('filter-count-all');
    const btnJournal = document.getElementById('filter-count-journal');
    const btnConf = document.getElementById('filter-count-conference');

    if (statTotal) statTotal.textContent = String(totalPubs);
    if (statQ1) statQ1.textContent = String(q1Count);
    if (heroPubBtn) heroPubBtn.textContent = `Publications (${totalPubs})`;
    if (btnAll) btnAll.textContent = `All (${totalPubs})`;
    if (btnJournal) btnJournal.textContent = `Journal Articles (${journalCount})`;
    if (btnConf) btnConf.textContent = `Conference Proceedings (${confCount})`;
  }

  function renderResearchInterests() {
    const grid = document.getElementById('research-grid');
    if (!grid) return;
    grid.innerHTML = DATA.researchInterests.map((item) => `
      <button type="button" data-topic="${item.title}" class="topic-card text-left bg-white p-5 rounded-xl border border-line hover:border-accent hover:shadow-sm transition-all group">
        <div class="w-9 h-9 rounded-lg bg-accentSoft text-accent flex items-center justify-center mb-4">
          <i data-lucide="${item.icon}" class="w-4 h-4"></i>
        </div>
        <h3 class="font-heading font-bold text-base text-ink group-hover:text-accent transition-colors">${item.title}</h3>
        <p class="mt-2 text-xs leading-relaxed text-muted">${item.description}</p>
        <span class="inline-flex items-center gap-1 mt-3 text-xs font-semibold text-accent">
          Filter papers <i data-lucide="arrow-right" class="w-3 h-3"></i>
        </span>
      </button>
    `).join('');

    grid.querySelectorAll('.topic-card').forEach((card) => {
      card.addEventListener('click', () => {
        state.topic = card.dataset.topic;
        state.filter = 'all';
        state.collapsed.journal = false;
        state.collapsed.conference = false;
        syncFilterUI();
        renderPublications();
        const pubSection = document.getElementById('publications');
        if (pubSection) pubSection.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function formatAuthorsHtml(authors) {
    return authors.map((name) => {
      if (name === DATA.profile.shortName) {
        return `<strong class="text-ink font-semibold underline decoration-accent/40 underline-offset-2">${name}</strong>`;
      }
      return name;
    }).join(', ');
  }

  function buildCitation(pub) {
    return `${pub.authors.join(', ')} (${pub.year}). ${pub.title}. ${pub.venue}.`;
  }

  function renderPublicationCard(pub) {
    const topicPills = pub.topics.map((t) =>
      `<span class="px-2 py-0.5 rounded bg-subtle text-[11px] font-medium text-muted border border-line/80">${t}</span>`
    ).join('');

    return `
      <article class="p-5 rounded-xl bg-white border border-line hover:border-accent/50 transition-colors">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${pub.badgeStyle}">${pub.badge}</span>
            <span class="text-xs font-semibold text-muted">${pub.year}</span>
          </div>
          <button type="button" data-copy-id="${pub.id}" class="copy-cite-btn inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium text-muted hover:text-accent hover:bg-accentSoft transition-colors">
            <i data-lucide="quote" class="w-3.5 h-3.5"></i>
            Copy Citation
          </button>
        </div>
        <h4 class="font-heading font-bold text-[15px] sm:text-base text-ink leading-snug">${pub.title}</h4>
        <p class="mt-2 text-xs sm:text-[13px] text-muted leading-relaxed">${formatAuthorsHtml(pub.authors)}</p>
        <p class="mt-1.5 text-xs sm:text-[13px] text-ink/85 italic">${pub.venue}</p>
        <div class="mt-3 flex flex-wrap items-center gap-1.5">${topicPills}</div>
      </article>
    `;
  }

  function renderPublications() {
    const container = document.getElementById('publications-container');
    if (!container) return;
    const q = state.query.trim().toLowerCase();

    const filtered = DATA.publications.filter((pub) => {
      if (state.filter !== 'all' && pub.type !== state.filter) return false;
      if (state.topic && !pub.topics.includes(state.topic)) return false;
      if (q) {
        const hay = `${pub.title} ${pub.authors.join(' ')} ${pub.venue} ${pub.year} ${pub.badge} ${pub.topics.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="p-8 rounded-xl bg-subtle border border-line text-center">
          <p class="text-sm text-muted">No publications match your current filter.</p>
          <button id="reset-pub-filters-btn" type="button" class="mt-3 px-4 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-accentHover transition-colors">
            Reset Filters
          </button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-pub-filters-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.filter = 'all';
          state.topic = null;
          state.query = '';
          const searchInput = document.getElementById('pub-search');
          if (searchInput) searchInput.value = '';
          syncFilterUI();
          renderPublications();
        });
      }
      return;
    }

    const groups = [
      { key: 'journal', label: 'Journal Articles', items: filtered.filter((p) => p.type === 'journal') },
      { key: 'conference', label: 'Conference Proceedings', items: filtered.filter((p) => p.type === 'conference') }
    ].filter((g) => g.items.length > 0);

    container.innerHTML = groups.map((group) => {
      const isCollapsed = state.collapsed[group.key];
      return `
        <div class="rounded-2xl bg-subtle/60 border border-line overflow-hidden ${isCollapsed ? 'collapsed' : ''}">
          <button type="button" data-toggle-group="${group.key}" aria-expanded="${!isCollapsed}" class="group-toggle-btn w-full px-5 py-4 flex items-center justify-between text-left hover:bg-subtle transition-colors">
            <div class="flex items-center gap-2.5">
              <h3 class="font-heading font-bold text-base text-ink">${group.label}</h3>
              <span class="px-2 py-0.5 rounded-full bg-white border border-line text-xs font-semibold text-muted">${group.items.length}</span>
            </div>
            <i data-lucide="chevron-down" class="chevron-icon w-4 h-4 text-muted"></i>
          </button>
          <div class="${isCollapsed ? 'hidden' : 'block'} px-4 pb-4 space-y-3">
            ${group.items.map(renderPublicationCard).join('')}
          </div>
        </div>
      `;
    }).join('');

    if (window.lucide) window.lucide.createIcons();
  }

  function renderExperienceAndEducation() {
    const expList = document.getElementById('experience-list');
    if (expList) {
      expList.innerHTML = DATA.experience.map((item) => `
        <div class="bg-white rounded-xl border border-line p-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          <div class="md:col-span-4">
            <div class="text-xs font-semibold uppercase tracking-wider ${item.isCurrent ? 'text-accent' : 'text-muted'}">${item.period}</div>
            <div class="mt-1.5 font-heading font-bold text-sm text-ink">${item.orgHtml}</div>
            <div class="text-xs text-muted mt-0.5">${item.subOrgHtml}</div>
          </div>
          <div class="md:col-span-8">
            <h3 class="font-heading font-bold text-base text-ink">${item.role}</h3>
            <ul class="mt-2.5 space-y-1.5 text-sm text-ink/85 list-disc pl-4">
              ${item.bulletsHtml.map((b) => `<li>${b}</li>`).join('')}
            </ul>
          </div>
        </div>
      `).join('');
    }

    const eduList = document.getElementById('education-list');
    if (eduList) {
      eduList.innerHTML = DATA.education.map((item) => `
        <div class="bg-white rounded-xl border border-line p-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          <div class="md:col-span-4">
            <div class="text-xs font-semibold uppercase tracking-wider ${item.isCurrent ? 'text-accent' : 'text-muted'}">${item.period}</div>
            <div class="mt-1.5 font-heading font-bold text-sm text-ink">${item.institutionHtml}</div>
            ${item.subInstitutionHtml ? `<div class="text-xs text-muted mt-0.5">${item.subInstitutionHtml}</div>` : ''}
          </div>
          <div class="md:col-span-8 space-y-2">
            <div class="flex flex-wrap items-center gap-2.5">
              <h3 class="font-heading font-bold text-base text-ink">${item.degree}</h3>
              ${item.gpa ? `<span class="px-2.5 py-0.5 rounded-full bg-subtle border border-line text-xs font-semibold text-ink">${item.gpa}</span>` : ''}
            </div>
            <p class="text-sm text-ink/85">
              <span class="font-semibold text-ink">Thesis:</span> ${item.thesis}
              ${item.thesisScore ? `<span class="inline-block ml-1 px-2 py-0.5 rounded bg-accentSoft text-accent text-xs font-semibold">${item.thesisScore}</span>` : ''}
            </p>
            ${item.supervisorsHtml ? `<p class="text-sm text-muted"><span class="font-semibold text-ink">Supervisors:</span> ${item.supervisorsHtml}</p>` : ''}
          </div>
        </div>
      `).join('');
    }
  }

  function renderAwardsSkillsAndReviews() {
    const awardsList = document.getElementById('awards-list');
    if (awardsList) {
      awardsList.innerHTML = DATA.awards.map((award) => `
        <div class="p-4 rounded-xl bg-subtle/70 border border-line">
          <div class="flex items-center justify-between gap-2">
            <h3 class="font-heading font-bold text-sm text-ink">${award.title}</h3>
            <span class="text-xs font-semibold ${award.highlight ? 'text-accent' : 'text-muted'} shrink-0">${award.date}</span>
          </div>
          <div class="text-xs text-muted mt-0.5">${award.orgHtml}</div>
          <p class="text-xs text-ink/80 mt-2 leading-relaxed">${award.description}</p>
        </div>
      `).join('');
    }

    const coreList = document.getElementById('skills-core-list');
    if (coreList) {
      coreList.innerHTML = DATA.skills.corePipeline.map((skill) =>
        `<span class="px-3 py-1 rounded-lg bg-white border border-line text-xs font-medium text-ink">${skill}</span>`
      ).join('');
    }

    const libList = document.getElementById('skills-lib-list');
    if (libList) {
      libList.innerHTML = DATA.skills.libraries.map((lib) =>
        `<span class="px-3 py-1 rounded-lg bg-white border border-line text-xs ${lib.primary ? 'font-semibold text-accent' : 'font-medium text-ink'}">${lib.name}</span>`
      ).join('');
    }

    const prList = document.getElementById('peer-review-list');
    const prBadge = document.getElementById('peer-review-summary-badge');
    if (prList && prBadge) {
      const items = [...DATA.peerReviews].sort((a, b) => a.journal.localeCompare(b.journal));
      const totalReviews = items.reduce((sum, item) => sum + item.count, 0);
      const totalVenues = items.length;
      prBadge.textContent = `${totalReviews} review${totalReviews === 1 ? '' : 's'} · ${totalVenues} publication${totalVenues === 1 ? '' : 's'}/grants`;

      prList.innerHTML = items.map((item, idx) => {
        const padClass = idx === items.length - 1 ? 'pt-2' : 'py-2';
        const countClass = item.count > 1 ? 'text-accent' : 'text-muted';
        return `
          <li class="${padClass} flex items-center justify-between gap-3">
            <span class="text-ink font-medium italic">${item.journal}</span>
            <span class="px-2 py-0.5 rounded-md bg-white border border-line text-[11px] font-semibold ${countClass} shrink-0">
              ${item.count} review${item.count === 1 ? '' : 's'}
            </span>
          </li>
        `;
      }).join('');
    }
  }

  function syncFilterUI() {
    document.querySelectorAll('.pub-filter-btn').forEach((btn) => {
      const isActive = btn.dataset.filter === state.filter;
      btn.className = isActive
        ? 'pub-filter-btn px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-accent text-white transition-colors'
        : 'pub-filter-btn px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-subtle text-muted border border-line hover:text-ink transition-colors';
    });

    const topicWrap = document.getElementById('active-topic-wrap');
    const topicLabel = document.getElementById('active-topic-label');
    if (topicWrap && topicLabel) {
      if (state.topic) {
        topicLabel.textContent = state.topic;
        topicWrap.classList.remove('hidden');
        topicWrap.classList.add('flex');
      } else {
        topicWrap.classList.add('hidden');
        topicWrap.classList.remove('flex');
      }
    }
  }

  function init() {
    initAvatar();
    renderDynamicStats();
    renderResearchInterests();
    renderPublications();
    renderExperienceAndEducation();
    renderAwardsSkillsAndReviews();

    // Mobile nav toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.toggle('hidden');
        mobileBtn.setAttribute('aria-expanded', String(!isHidden));
      });
      document.querySelectorAll('.mobile-nav-link').forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.classList.add('hidden');
          mobileBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Copy email in Contact section
    const contactCopyBtn = document.getElementById('contact-copy-email-btn');
    if (contactCopyBtn) {
      contactCopyBtn.addEventListener('click', () => {
        copyText(DATA.profile.email, `Email copied: ${DATA.profile.email}`);
      });
    }

    // Clear topic filter
    const clearTopicBtn = document.getElementById('clear-topic-btn');
    if (clearTopicBtn) {
      clearTopicBtn.addEventListener('click', () => {
        state.topic = null;
        syncFilterUI();
        renderPublications();
      });
    }

    // Category filter buttons
    document.querySelectorAll('.pub-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filter = btn.dataset.filter;
        syncFilterUI();
        renderPublications();
      });
    });

    // Search input
    const searchInput = document.getElementById('pub-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.query = e.target.value;
        renderPublications();
      });
    }

    // Delegated clicks inside publications container
    const pubContainer = document.getElementById('publications-container');
    if (pubContainer) {
      pubContainer.addEventListener('click', (e) => {
        const copyBtn = e.target.closest('.copy-cite-btn');
        if (copyBtn) {
          const pub = DATA.publications.find((p) => p.id === copyBtn.dataset.copyId);
          if (pub) copyText(buildCitation(pub), 'Citation copied to clipboard');
          return;
        }
        const toggleBtn = e.target.closest('.group-toggle-btn');
        if (toggleBtn) {
          const key = toggleBtn.dataset.toggleGroup;
          state.collapsed[key] = !state.collapsed[key];
          renderPublications();
        }
      });
    }

    // Scrollspy for desktop nav
    const sections = ['about', 'research', 'publications', 'experience', 'awards'];
    const navLinks = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', () => {
      let current = 'about';
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          current = id;
        }
      });
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
      });
    }, { passive: true });

    if (window.lucide) window.lucide.createIcons();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
