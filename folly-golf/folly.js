/* Folly Golf. The page is static; the only script is the year in the footer. */
(function () {
  "use strict";
  var yil = document.getElementById("yil");
  if (yil) yil.textContent = new Date().getFullYear();
})();
