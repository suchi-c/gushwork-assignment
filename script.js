document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Header — appears after first fold, hides when scrolling back up
    const header = document.getElementById('mainHeader');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentY = window.scrollY;
        const fold = window.innerHeight;

        if (currentY > fold) {
            if (currentY < lastScrollY) {
                // Scrolling up past first fold — hide sticky
                header.classList.remove('sticky');
                header.classList.add('sticky-hidden');
            } else {
                // Scrolling down past first fold — show sticky
                header.classList.remove('sticky-hidden');
                header.classList.add('sticky');
                spacer.style.display = 'block';
            }
        } else {
            // Back in the first fold — remove all sticky states
            header.classList.remove('sticky', 'sticky-hidden');
            spacer.style.display = 'none';
        }

        lastScrollY = currentY;
    }, { passive: true });

    // Spacer prevents layout jump when header becomes fixed
    const spacer = document.createElement('div');
    spacer.style.height = header.offsetHeight + 'px';
    spacer.style.display = 'none';
    header.parentNode.insertBefore(spacer, header.nextSibling);

    // 2. Image Zoom with external lens panel
    const imageWrapper = document.getElementById('imageWrapper');
    const mainImage = document.getElementById('mainImage');
    const zoomLens = document.getElementById('zoomLens');
    const zoomResult = document.getElementById('zoomResult');

    function runZoom(e) {
        const rect = imageWrapper.getBoundingClientRect();
        const lensW = zoomLens.offsetWidth;
        const lensH = zoomLens.offsetHeight;
        let x = e.clientX - rect.left - lensW / 2;
        let y = e.clientY - rect.top - lensH / 2;
        x = Math.max(0, Math.min(x, rect.width - lensW));
        y = Math.max(0, Math.min(y, rect.height - lensH));
        zoomLens.style.left = x + 'px';
        zoomLens.style.top = y + 'px';
        const cx = zoomResult.offsetWidth / lensW;
        const cy = zoomResult.offsetHeight / lensH;
        zoomResult.style.backgroundSize = `${rect.width * cx}px ${rect.height * cy}px`;
        zoomResult.style.backgroundPosition = `-${x * cx}px -${y * cy}px`;
    }

    imageWrapper.addEventListener('mouseenter', () => {
        if (window.matchMedia('(hover: none)').matches) return;
        zoomResult.style.backgroundImage = `url('${mainImage.src}')`;
        zoomLens.style.display = 'block';
        zoomResult.style.display = 'block';
    });

    imageWrapper.addEventListener('mousemove', (e) => {
        if (window.matchMedia('(hover: none)').matches) return;
        runZoom(e);
    });

    imageWrapper.addEventListener('mouseleave', () => {
        zoomLens.style.display = 'none';
        zoomResult.style.display = 'none';
    });

    // 3. Thumbnails Interaction
    const thumbnails = document.querySelectorAll('.thumbnail');

    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', () => {
            thumbnails.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            const src = thumb.getAttribute('data-src');
            mainImage.src = src;
            if (zoomResult.style.display === 'block') {
                zoomResult.style.backgroundImage = `url('${src}')`;
            }
        });
    });

    // 4. Arrow Navigation
    const btnLeft = document.getElementById('btnPrev');
    const btnRight = document.getElementById('btnNext');

    const updateImageByStep = (step) => {
        const activeIndex = Array.from(thumbnails).findIndex(t => t.classList.contains('active'));
        let nextIndex = activeIndex + step;
        if (nextIndex >= thumbnails.length) nextIndex = 0;
        if (nextIndex < 0) nextIndex = thumbnails.length - 1;
        thumbnails[nextIndex].click();
    };

    if (btnLeft) btnLeft.addEventListener('click', () => updateImageByStep(-1));
    if (btnRight) btnRight.addEventListener('click', () => updateImageByStep(1));

    // 5. FAQ Accordion
    const faqTriggers = document.querySelectorAll('.faq-trigger');

    faqTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const item = trigger.closest('.faq-item');
            const icon = trigger.querySelector('.faq-icon i');

            if (item.classList.contains('active')) {
                item.classList.remove('active');
                icon.classList.replace('fa-chevron-up', 'fa-chevron-down');
                trigger.setAttribute('aria-expanded', 'false');
            } else {
                document.querySelectorAll('.faq-item').forEach(otherItem => {
                    otherItem.classList.remove('active');
                    const otherIcon = otherItem.querySelector('.faq-icon i');
                    if (otherIcon) otherIcon.classList.replace('fa-chevron-up', 'fa-chevron-down');
                    const otherTrigger = otherItem.querySelector('.faq-trigger');
                    if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
                });

                item.classList.add('active');
                icon.classList.replace('fa-chevron-down', 'fa-chevron-up');
                trigger.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // 6. Applications Carousel Navigation
    const appCarousel = document.getElementById('appCarousel');
    const appPrev = document.getElementById('appPrev');
    const appNext = document.getElementById('appNext');

    if (appCarousel && appPrev && appNext) {
        const scrollAmount = 364;
        appPrev.addEventListener('click', () => appCarousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' }));
        appNext.addEventListener('click', () => appCarousel.scrollBy({ left: scrollAmount, behavior: 'smooth' }));
    }

    // 6b. Testimonials drag-to-scroll (all screen sizes)
    const testimScroll = document.querySelector('.testimonials-scroll');
    if (testimScroll) {
        let isDown = false, startX, scrollLeft;
        testimScroll.addEventListener('mousedown', e => {
            if (e.button !== 0) return;
            isDown = true;
            startX = e.pageX - testimScroll.offsetLeft;
            scrollLeft = testimScroll.scrollLeft;
            testimScroll.style.cursor = 'grabbing';
        });
        testimScroll.addEventListener('mouseleave', () => { isDown = false; testimScroll.style.cursor = 'grab'; });
        testimScroll.addEventListener('mouseup', () => { isDown = false; testimScroll.style.cursor = 'grab'; });
        testimScroll.addEventListener('mousemove', e => {
            if (!isDown) return;
            e.preventDefault();
            testimScroll.scrollLeft = scrollLeft - (e.pageX - testimScroll.offsetLeft - startX);
        });
        testimScroll.style.cursor = 'grab';
    }

    // 7. Manufacturing Tabs
    const processTabs = document.querySelectorAll('.process-tab');
    const stepBadge = document.getElementById('processStepBadge');
    const total = processTabs.length;
    let currentStep = 0;

    function setProcessStep(index) {
        currentStep = (index + total) % total;
        processTabs.forEach((t, i) => t.classList.toggle('active', i === currentStep));
        if (stepBadge) {
            const label = processTabs[currentStep].textContent.trim();
            stepBadge.textContent = `Step ${currentStep + 1}/${total}: ${label}`;
        }
    }

    processTabs.forEach((tab, i) => {
        tab.addEventListener('click', () => setProcessStep(i));
    });

    const mobilePrev = document.getElementById('processMobilePrev');
    const mobileNext = document.getElementById('processMobileNext');
    if (mobilePrev) mobilePrev.addEventListener('click', () => setProcessStep(currentStep - 1));
    if (mobileNext) mobileNext.addEventListener('click', () => setProcessStep(currentStep + 1));

    // 8. Mobile Navigation Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
    }

    // 9. Modal helpers
    function openModal(modalEl) {
        modalEl.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeModal(modalEl) {
        modalEl.classList.remove('open');
        document.body.style.overflow = '';
    }

    function wireModal(triggerId, modalId, closeId) {
        const trigger = document.getElementById(triggerId);
        const modal   = document.getElementById(modalId);
        const closeBtn = document.getElementById(closeId);
        if (!trigger || !modal) return;

        trigger.addEventListener('click', () => openModal(modal));
        if (closeBtn) closeBtn.addEventListener('click', () => closeModal(modal));
        // Close on backdrop click
        modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(modal); });
    }

    wireModal('btnDownloadDatasheet', 'datasheetModal', 'closeDatasheetModal');
    wireModal('btnRequestQuote',      'quoteModal',      'closeQuoteModal');

    // Enable Download Brochure btn only when email has value
    const datasheetEmail = document.getElementById('datasheetEmail');
    const datasheetSubmitBtn = document.getElementById('datasheetSubmitBtn');
    if (datasheetEmail && datasheetSubmitBtn) {
        datasheetEmail.addEventListener('input', () => {
            datasheetSubmitBtn.classList.toggle('enabled', datasheetEmail.value.trim().length > 0);
        });
    }

    // Close any open modal on ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal-overlay.open').forEach(closeModal);
        }
    });
});
