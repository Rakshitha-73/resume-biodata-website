$(function () {
  $(".year").text(new Date().getFullYear());
  $(".menu-toggle").on("click", function () {
    $(".nav-links").toggleClass("open");
  });
});
