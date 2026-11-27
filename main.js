document.addEventListener("DOMContentLoaded", () => {
  //-----------------------------------
  // コピーライトの西暦を動的に出力する
  // ----------------------------------
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }
});
