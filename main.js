document.addEventListener("DOMContentLoaded", () => {
  //-----------------------------------
  // コピーライトの西暦を動的に出力する
  // ----------------------------------
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }
  //-----------------------------------
  // Splide サムネイルスライダー
  // ----------------------------------
  var main = new Splide("#main-carousel", {
    type: "fade",
    rewind: true,
    pagination: false,
    arrows: false,
    height: 450,
    breakpoints: {
      600: {
        height: 240,
      },
    },
  });

  var thumbnails = new Splide("#thumbnail-carousel", {
    fixedWidth: 100,
    fixedHeight: 100,
    gap: 8,
    rewind: true,
    pagination: false,
    cover: true,
    isNavigation: true,
    arrows: false,
    breakpoints: {
      600: {
        fixedWidth: 88,
        fixedHeight: 88,
      },
    },
  });

  main.sync(thumbnails);
  main.mount();
  thumbnails.mount();
});
