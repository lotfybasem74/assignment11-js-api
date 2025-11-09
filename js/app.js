(function ($, document, window) {

  $(document).ready(function () {

    $(".mobile-navigation").append($(".main-navigation .menu").clone());

    $(".menu-toggle").on("click", function () {
      $(".mobile-navigation").slideToggle();
    });

    const $mapElement = $(".map");
    const lat = $mapElement.data("latitude");
    const lng = $mapElement.data("longitude");

    if ($mapElement.length) {
      $mapElement.gmap3({
        map: {
          options: {
            center: [lat, lng],
            zoom: 15,
            scrollwheel: false,
          },
        },
        marker: {
          latLng: [lat, lng],
        },
      });
    }
  });

  $(window).on("load", function () {
  });

})(jQuery, document, window);
