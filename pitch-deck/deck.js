/* ============================================================
   Fuse Bridge Global Pitch Deck — Presentation Controller
   ============================================================ */

(function () {
  "use strict";

  const slides = Array.from(document.querySelectorAll(".slide"));
  const total = slides.length;
  let current = 0;

  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const counterEl = document.getElementById("slideCounter");
  const progressFill = document.getElementById("progressFill");
  const notesBtn = document.getElementById("notesBtn");
  const notesDrawer = document.getElementById("notesDrawer");
  const closeNotesBtn = document.getElementById("closeNotesBtn");
  const notesSlideLabel = document.getElementById("notesSlideLabel");
  const notesText = document.getElementById("notesText");
  const overviewBtn = document.getElementById("overviewBtn");
  const overviewModal = document.getElementById("overviewModal");
  const closeOverviewBtn = document.getElementById("closeOverviewBtn");
  const overviewGrid = document.getElementById("overviewGrid");
  const fullscreenBtn = document.getElementById("fullscreenBtn");
  const printBtn = document.getElementById("printBtn");

  const pad = (n) => String(n).padStart(2, "0");

  // Build Overview Thumbnails
  slides.forEach((slide, idx) => {
    const btn = document.createElement("button");
    btn.className = "thumb-btn";
    btn.innerHTML = `<span class="thumb-num">${pad(idx + 1)} / ${pad(total)}</span><span class="thumb-title">${slide.dataset.title || "Slide " + (idx + 1)}</span>`;
    btn.addEventListener("click", () => {
      goTo(idx);
      closeOverview();
    });
    overviewGrid.appendChild(btn);
  });

  const thumbBtns = Array.from(overviewGrid.querySelectorAll(".thumb-btn"));

  function goTo(index) {
    current = Math.max(0, Math.min(total - 1, index));
    slides.forEach((s, i) => s.classList.toggle("active", i === current));
    thumbBtns.forEach((t, i) => t.classList.toggle("current", i === current));

    counterEl.textContent = `${pad(current + 1)} / ${pad(total)}`;
    progressFill.style.width = `${((current + 1) / total) * 100}%`;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === total - 1;

    notesSlideLabel.textContent = `Slide ${pad(current + 1)}`;
    notesText.textContent = slides[current].dataset.notes || "No presenter notes for this slide.";
  }

  function toggleNotes(force) {
    const open = typeof force === "boolean" ? force : !notesDrawer.classList.contains("open");
    notesDrawer.classList.toggle("open", open);
    notesBtn.classList.toggle("active", open);
  }

  function openOverview() {
    overviewModal.classList.add("open");
    overviewBtn.classList.add("active");
  }

  function closeOverview() {
    overviewModal.classList.remove("open");
    overviewBtn.classList.remove("active");
  }

  prevBtn.addEventListener("click", () => goTo(current - 1));
  nextBtn.addEventListener("click", () => goTo(current + 1));
  notesBtn.addEventListener("click", () => toggleNotes());
  closeNotesBtn.addEventListener("click", () => toggleNotes(false));
  overviewBtn.addEventListener("click", () =>
    overviewModal.classList.contains("open") ? closeOverview() : openOverview()
  );
  closeOverviewBtn.addEventListener("click", closeOverview);
  printBtn.addEventListener("click", () => window.print());

  fullscreenBtn.addEventListener("click", () => {
    const el = document.documentElement;
    if (!document.fullscreenElement && el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
      if (!overviewModal.classList.contains("open")) {
        e.preventDefault();
        goTo(current + 1);
      }
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      if (!overviewModal.classList.contains("open")) {
        e.preventDefault();
        goTo(current - 1);
      }
    } else if (e.key.toLowerCase() === "g") {
      overviewModal.classList.contains("open") ? closeOverview() : openOverview();
    } else if (e.key.toLowerCase() === "n") {
      toggleNotes();
    } else if (e.key.toLowerCase() === "f") {
      fullscreenBtn.click();
    } else if (e.key === "Escape") {
      closeOverview();
      toggleNotes(false);
    }
  });

  // Touch swipe navigation
  let startX = 0;
  const frame = document.getElementById("slideFrame");
  frame.addEventListener("touchstart", (e) => {
    startX = e.changedTouches[0].screenX;
  }, { passive: true });
  frame.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].screenX - startX;
    if (Math.abs(dx) > 50) {
      goTo(dx < 0 ? current + 1 : current - 1);
    }
  }, { passive: true });

  // Currency switcher on Slide 11
  const currBtns = document.querySelectorAll(".curr-btn");
  const tierAmts = document.querySelectorAll(".tier-amt");
  currBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const c = btn.dataset.curr;
      currBtns.forEach((b) => b.classList.toggle("active", b === btn));
      tierAmts.forEach((el) => {
        el.textContent = el.dataset[c] || el.dataset.usd;
      });
    });
  });

  // Initialize
  goTo(0);
})();
