// copy menu for mobile
function copyMenu() {
    var dptCategory = document.querySelector('.dpt-cat');
    var dptPlace = document.querySelector('.departments');
    if (dptCategory && dptPlace) {
        dptPlace.innerHTML = dptCategory.innerHTML;
    }

    var mainNav = document.querySelector('.header-nav nav');
    var navPlace = document.querySelector('.off-canvas nav');
    if (mainNav && navPlace) {
        navPlace.innerHTML = mainNav.innerHTML;
    }

    var topNav = document.querySelector('.header-top');
    var topPlace = document.querySelector('.off-canvas .thetop-nav');
    if (topNav && topPlace) {
        topPlace.innerHTML = topNav.innerHTML;
    }
}
copyMenu();

// show mobile menu
const menuButton = document.querySelector('.trigger');
const closeButton = document.querySelector('.t-close');
const siteEl = document.querySelector('.site');

if (menuButton) {
    menuButton.addEventListener('click', function () {
        siteEl.classList.toggle('showmenu');
    });
}

if (closeButton) {
    closeButton.addEventListener('click', function () {
        siteEl.classList.remove('showmenu');
    });
}

// close menu when overlay is clicked
const overlay = document.querySelector('.overlay');
if (overlay) {
    overlay.addEventListener('click', function () {
        siteEl.classList.remove('showmenu');
        siteEl.classList.remove('showsearch');
    });
}

// show sub menu on mobile — fixed: was checking classList != 'expand' incorrectly
const submenu = document.querySelectorAll('.has-child .icon-small');
submenu.forEach((menu) => menu.addEventListener('click', toggle));

function toggle(e) {
    e.preventDefault();
    const currentParent = this.closest('.has-child');
    submenu.forEach((item) => {
        const parent = item.closest('.has-child');
        if (parent !== currentParent) {
            parent.classList.remove('expand');
        }
    });
    currentParent.classList.toggle('expand');
}

// slider
if (typeof Swiper !== 'undefined') {
    const swiper = new Swiper('.swiper', {
        loop: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
    });
}

// show search (bottom bar)
const searchButton = document.querySelector('.t-search');
const searchClose = document.querySelector('.search-close');

if (searchButton) {
    searchButton.addEventListener('click', function (e) {
        e.preventDefault();
        siteEl.classList.toggle('showsearch');
    });
}

if (searchClose) {
    searchClose.addEventListener('click', function (e) {
        e.preventDefault();
        siteEl.classList.remove('showsearch');
    });
}
