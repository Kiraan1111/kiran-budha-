// 現在の年を表示（要素が存在する場合のみ）
function displayCurrentYear() {
    const yearElement = document.querySelector("#displayYear");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Isotope フィルターとレイアウトの初期化
function initIsotopeFilter() {
    const $grid = $(".grid");
    if (!$grid.length || typeof $.fn.isotope !== "function") {
        return;
    }

    $grid.isotope({
        itemSelector: ".all",
        percentPosition: false,
        masonry: {
            columnWidth: ".all"
        }
    });

    $(".filters_menu li").on("click", function () {
        const $this = $(this);
        $(".filters_menu li").removeClass("active");
        $this.addClass("active");

        const filterValue = $this.attr("data-filter");
        $grid.isotope({ filter: filterValue });
    });
}

// Nice Select の初期化
function initNiceSelect() {
    if (typeof $.fn.niceSelect === "function") {
        $("select").niceSelect();
    }
}

// Google マップの初期化
function myMap() {
    const mapElement = document.getElementById("googleMap");
    if (!mapElement || typeof google === "undefined" || !google.maps) {
        return;
    }

    const mapProp = {
        center: new google.maps.LatLng(40.712775, -74.005973),
        zoom: 18
    };

    new google.maps.Map(mapElement, mapProp);
}

// クライアントセクションの Owl Carousel 初期化
function initClientCarousel() {
    const $carousel = $(".client_owl-carousel");
    if (!$carousel.length || typeof $.fn.owlCarousel !== "function") {
        return;
    }

    $carousel.owlCarousel({
        loop: true,
        margin: 0,
        dots: false,
        nav: true,
        autoplay: true,
        autoplayHoverPause: true,
        navText: [
            '<i class="fa fa-angle-left" aria-hidden="true"></i>',
            '<i class="fa fa-angle-right" aria-hidden="true"></i>'
        ],
        responsive: {
            0: {
                items: 1
            },
            768: {
                items: 2
            },
            1000: {
                items: 2
            }
        }
    });
}

// DOM 読み込み完了時の処理
$(function () {
    displayCurrentYear();
    initNiceSelect();
    initClientCarousel();
});

// 画像などの全リソース読み込み完了後に Isotope を初期化
$(window).on("load", function () {
    initIsotopeFilter();
});