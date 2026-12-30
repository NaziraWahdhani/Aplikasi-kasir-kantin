// Penyimpanan bersama (localStorage) dan hal umum antarhalaman
var Store = {
  get: function (k, def) {
    try { return JSON.parse(localStorage.getItem("yuzki_" + k)) || def; } catch (e) { return def; }
  },
  set: function (k, v) {
    try { localStorage.setItem("yuzki_" + k, JSON.stringify(v)); }
    catch (e) { popup("Gagal menyimpan", "Coba gunakan foto yang lebih kecil.", { warn: true }); }
  },
  clean: function (s) { return String(s || "").replace(/[<>"]/g, ""); },
  today: function () {
    var d = new Date(), p = function (n) { return String(n).padStart(2, "0"); };
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  }
};

// Popup bergaya sama dengan "Produk tersimpan". Jika onYes diisi, muncul tombol Batal.
function popup(title, desc, opt) {
  opt = opt || {};
  $(".popup-overlay").remove();
  var $o = $('<div class="popup-overlay" role="alertdialog" aria-modal="true"><div class="popup-modal-card">' +
    '<div class="popup-check-circle"><i class="bi"></i></div>' +
    '<h5 class="popup-modal-title mt-2 mb-1"></h5><p class="popup-modal-desc mb-3"></p>' +
    '<div class="d-flex gap-2"></div></div></div>');
  $o.find(".popup-check-circle").toggleClass("warn", !!opt.warn).find("i").addClass(opt.warn ? "bi-exclamation-lg" : "bi-check-lg");
  $o.find("h5").text(title);
  $o.find("p").text(desc);
  function button(label, cls, fn) {
    return $('<button type="button" class="btn w-100"></button>').addClass(cls).text(label)
      .on("click", function () { $o.remove(); if (fn) fn(); }).appendTo($o.find(".d-flex"));
  }
  if (opt.onYes) button("Batal", "popup-btn-batal");
  var $ok = button(opt.yes || "Oke", "popup-btn-oke", opt.onYes || opt.onOk);
  $("body").append($o);
  $ok.trigger("focus");
}

if (!sessionStorage.getItem("yuzki_kasir")) location.replace("login.html");

$(function () {
  function clock() {
    var d = new Date();
    $("#liveDate").text(d.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "short", year: "numeric" }));
    $("#liveClock").text(String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"));
  }
  clock();
  setInterval(clock, 1000);

  // Konfirmasi Keluar (Beranda sudah punya sendiri lewat .btn-logout)
  $('a[href="login.html"]').not(".btn-logout").on("click", function (e) {
    e.preventDefault();
    popup("Keluar", "Apakah Anda yakin ingin keluar dari shift ini?", {
      warn: true, yes: "Keluar", onYes: function () { location.href = "login.html"; }
    });
  });
});
