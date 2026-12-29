$(document).ready(function () {
  const STORAGE_KEY_THEME = "shireesh_theme";
  const STORAGE_KEY_PHOTO = "shireesh_profile_photo";

  function showToast(message) {
    $(".toast")
      .text(message)
      .stop(true, true)
      .fadeIn(200)
      .delay(1800)
      .fadeOut(300);
  }

  // Persistent dark mode
  if (localStorage.getItem(STORAGE_KEY_THEME) === "dark") {
    $("body").addClass("dark-mode");
    $("#theme-toggle").text("Light Mode");
  }

  $("#theme-toggle").on("click", function () {
    $("body").toggleClass("dark-mode");
    const isDark = $("body").hasClass("dark-mode");
    $(this).text(isDark ? "Light Mode" : "Dark Mode");
    localStorage.setItem(STORAGE_KEY_THEME, isDark ? "dark" : "light");
  });

  // Apply uploaded portrait across all pages if present, else fallback to repo file
  const savedPhoto = localStorage.getItem(STORAGE_KEY_PHOTO);
  if (savedPhoto) {
    $(".portrait-img").attr("src", savedPhoto);
  }

  $(".portrait-img").on("error", function () {
    if (!$(this).data("fallback-applied")) {
      $(this).data("fallback-applied", true);
      $(this).attr("src", "shireesh-profile.jpg");
    }
  });

  // Client-side image upload & preview
  $(".photo-input").on("change", function (e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showToast("Please select a valid image file.");
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      showToast("Choose an image under 3 MB for browser storage.");
      return;
    }

    const reader = new FileReader();
    reader.onload = function (event) {
      const dataUrl = event.target.result;
      try {
        localStorage.setItem(STORAGE_KEY_PHOTO, dataUrl);
      } catch (err) {
        showToast("Preview loaded (storage quota reached for saving).");
      }
      $(".portrait-img").data("fallback-applied", false).attr("src", dataUrl);
      showToast("Profile photo updated.");
    };
    reader.readAsDataURL(file);
  });

  // Staggered section reveal + skill meters
  $(".reveal").each(function (i) {
    $(this)
      .delay(110 * i)
      .fadeIn(460, function () {
        $(this)
          .find(".meter-fill")
          .each(function () {
            const target = $(this).data("level");
            $(this).css("width", target + "%");
          });
      });
  });

  // Reading progress hairline
  $(window).on("scroll", function () {
    const scrollTop = $(window).scrollTop();
    const docHeight = $(document).height() -$(window).height();
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    $(".progress-fill").css("width", pct + "%");
  });

  // Project accordion
  $(".project-card").on("click", function () {
    const body = $(this).find(".project-body");
    const sign = $(this).find(".toggle-sign");
    body.stop(true, true).slideToggle(240);
    sign.text(sign.text() === "+" ? "−" : "+");
  });

  // Category filter chips
  $(".filter-chip").on("click", function (e) {
    e.stopPropagation();
    const cat = $(this).data("filter");
    $(".filter-chip").removeClass("active");
    $(this).addClass("active");
    if (cat === "all") {
      $(".project-card").fadeIn(220);
    } else {
      $(".project-card").hide();
      $('.project-card[data-category="' + cat + '"]').fadeIn(220);
    }
  });

  // Copy contact details
  $(".copy-btn").on("click", function () {
    const text = $(this).data("copy");
    navigator.clipboard?.writeText(text);
    showToast("Copied: " + text);
  });
});
