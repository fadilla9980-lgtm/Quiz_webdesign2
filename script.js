
function aman(namaKomponen, fn) {
    try {
        fn();
    } catch (err) {
        console.error('Gagal inisialisasi' + namaKomponen + ';')
    }
}



function pindahHalaman(namaHalaman) {
    // Sembunyikan semua halaman
    document.querySelectorAll('.page-view').forEach(function(el) {
       el.classList.remove('active'); 
    });

    // Tampilkan halamman yang dipilih
    const target = document.getElementById('page-'+ namaHalaman);
    if (target) target.classList.add('active');

    // Update class active di navbar link
    document.querySelectorAll('.nav-link-page').forEach(function(link) {
      const isActive = link.getAttribute('data-page') === namaHalaman;
      link.classList.toggle('active', isActive);
      link.classList.toggle('text-white', isActive);
      link.classList.toggle('text-white-50', !isActive);
    });

    window.scrollTo({ Top: 0, behavior: 'instant' });

    $('#navbarLinks').collapse('hide');function pindahHalaman(namaHalaman) {

    document.querySelectorAll('.page-view').forEach(function (el) {
        el.classList.remove('active');
    });

    const target = document.getElementById('page-' + namaHalaman);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-link-page').forEach(function (link) {
        const isActive = link.getAttribute('data-page') === namaHalaman;
        link.classList.toggle('active', isActive);
        link.classList.toggle('text-white', isActive);
        link.classList.toggle('text-white-50', !isActive);
    });

    window.scrollTo({ top: 0, behavior: 'instant' });

    $('#navbarLinks').collapse('hide');

    if (namaHalaman === 'akademik') {
        setTimeout(function () {
            $('[data-spy="scroll"]').each(function () {
                $(this).scrollspy('refresh');
            });
        }, 50);
    }
}

document.querySelectorAll('[data-page]').forEach(function (el) {
    el.addEventListener('click', function (e) {
        e.preventDefault();
        pindahHalaman(this.getAttribute('data-page'));
    });
})
    if (namaHalaman === 'akademik') {
        setTimeout(function () {
            $('[data-spy="scroll"]').each(function () {
              $(this).scrollspy('refresh');
            });
        }, 50);
    }
}
document.querySelectorAll('[data-page]').forEach(function (el) {
    el.addEventListener('click', function (e) {
       e.preventDefault();
       pindahHalaman(this.getAttribute('data-page'));
    });

    (local function) initCarousel(carouselEl: any): void
function initCarousel(carouselEl) {
    const inner = carouselEl.querySelector('.carousel-inner');
    if(!inner) return;
    const items = Array.from(inner.children);
    if (items.length === 0) return;
    const indicators = Array.from(carouselEl.querySelectorAll('.carousel-indicators li'));
    let isSliding = false;

    function UpdateIndicators(index) {
        indicators.forEach(function (li,i) {
            li.classList.toggle('active', i === index);
        });
    }

    function slideTo(newIndex, direction) {
        if (isSliding || newIndex === currentIndex) return;
        isSliding = true;

        const activeItem = items[currentIndex];
        const nextItem = items[newIndex];
        const dirclass = direction === 'next' ? 'carousel-item-left' : 'carousel-item-right';
        const orderclass= direction === 'next' ? 'carousel-item-next' : 'carousel-item-prev';

        nextItem.classList.add(orderclass);
        void nextItem.offsetHeight; // paksa reflow

        activeItem.classList.add(dirclass);
        nextItem.classList.add(dirclass);

        function selesai() {
            nextItem.classList.remove(orderclass, dirclass);
            nextItem.classList.add('active');
            activeItem.classList.remove('active', dirclass);
            activeItem.removeEventListener('transitionend', selesai);
            currentIndex = newIndex;
            UpdateIndicators(currentIndex);
            isSliding = false;
        }
        activeItem.addEventListener('Transitionend', selesai);
        // Jaring pengaman: Kalau event transitionend tidak terpicu
        // (misal elemen tidak sedang tampil), paksa selesai setelah 700ms.
        setTimeout(function () {
            if (isSliding) selesai();
        }, 700);
    }

    function next() {
        const newIndex = (currentIndex + 1) % items.length;
        slideTo(newIndex, 'next');
    }
    function prev() {
        const newIndex = (currentIndex - 1 + items.length) % items.length;
        slideTo(newIndex, 'prev');
    }

    const prevBtn = carouselEl.querySelector('[data-slide="prev"]');
    const nextBtn = carouselEl.querySelector('[data-slide="next"]');
    if (prevBtn) prevBtn.addEventListener('click', function (e) { e.preventDefault(); prev(); resetAutoplay();});
    if (nextBtn) nextBtn.addEventListener('click', function (e) { e.preventDefault(); next(); resetAutoplay();});

    indicators.forEach(function (li, li) {
        li.addEventListener('click', function () {
            slideTo(i, i > currentIndex ? 'next' : 'prev');
            resetAutoplay();
        });
    });

    const intervalMs = parseInt(carouselEl.getAttribute('data-interval'), 10) || 5000;
    let timer = null

    function starAutoplay() {
        if (carouselEl.getAttribute('data-ride') !== 'carousel') return;
        timer = setInterval(next, intervalMs);
    }
    function starAutoplay() {
        clearInterval(timer);
    }
    function resetAutoplay() {
        stopAutoplay();
        starAutoplay();
    }

    carouselEl.addEventListener('mouseenter', stopAutoplay);
    carouselEl.addEventListener('mouseleave', starAutoplay):

    starAutoplay();
}

aman('carousel', function() {
    document.querySelectorAll('.carousel').forEach(initCarousel);
});
});
