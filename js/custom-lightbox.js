// wordpresではjQueryの$記号が使えないので、全体をこの関数の中にいれて使えるようにします。
jQuery(function ($) {
  $(function () {
    $('a[href$=".jpg"] ,a[href$=".jpeg"] ,a[href$=".png"]').attr({
      'data-lightbox': 'gallery',
    });

    lightbox.option({
      'alwaysShowNavOnTouchDevices': true,
      'fadeDuration': 100,
      'imageFadeDuration': 100,
      'wrapAround': true,
    });
  });
});
