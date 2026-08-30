(function () {
  var toggle = document.querySelector(".menu-toggle");
  var mobileNav = document.querySelector(".mobile-nav");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      var menu = toggle.querySelector(".icon-menu");
      var close = toggle.querySelector(".icon-close");
      if (menu && close) {
        menu.style.display = open ? "none" : "block";
        close.style.display = open ? "block" : "none";
      }
    });
  }

  var reveals = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
  function show(el) {
    el.classList.add("in");
  }
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            show(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -10% 0px" }
    );
    reveals.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        show(el);
      } else {
        io.observe(el);
      }
    });
  } else {
    reveals.forEach(show);
  }

  var chips = document.querySelectorAll(".chip[href^='#']");
  var sections = [];
  chips.forEach(function (chip) {
    var id = chip.getAttribute("href").slice(1);
    var sec = document.getElementById(id);
    if (sec) sections.push({ chip: chip, sec: sec });
  });
  if (sections.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          chips.forEach(function (c) {
            c.classList.remove("active");
          });
          var match = sections.find(function (s) {
            return s.sec === entry.target;
          });
          if (match) match.chip.classList.add("active");
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0.1 }
    );
    sections.forEach(function (s) {
      spy.observe(s.sec);
    });
  }

  var form = document.getElementById("inquiry-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.querySelector("[name='_gotcha']").value) return;
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var company = form.company.value.trim();
      var country = form.country.value.trim();
      var category = form.category.value;
      var message = form.message.value.trim();
      var body =
        "Name: " +
        name +
        "\nEmail: " +
        email +
        "\nCompany: " +
        company +
        "\nCountry: " +
        country +
        "\nCategory: " +
        category +
        "\n\n" +
        message;
      var mailto =
        "mailto:pegasustradex@gmail.com?subject=" +
        encodeURIComponent("Export inquiry — " + category) +
        "&body=" +
        encodeURIComponent(body);
      window.location.href = mailto;
      form.style.display = "none";
      var success = document.getElementById("form-success");
      if (success) success.classList.add("show");
    });
  }
})();
