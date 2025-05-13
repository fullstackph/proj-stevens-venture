$(document).ready(function () {
  var activeCat = "";
  function filterGroup(group) {
      if (activeCat != group) {
          $("#cards div.card").filter("." + group).show();
          $("#cards div.card").filter(":not(." + group + ")").hide();
          activeCat = group;
      }
  }

  $(".cat-all").click(function () {
      $("#cards div.card").show();
      activeCat = "all";
  });

  $(".cat-tech").click(function () { filterGroup("card-tech"); });
  $(".cat-auto").click(function () { filterGroup("card-auto"); });
  $(".cat-inv").click(function () { filterGroup("card-inv"); });
  $(".cat-rent").click(function () { filterGroup("card-rent"); });
  $(".cat-sta").click(function () { filterGroup("card-sta"); });
  $(".cat-film").click(function () { filterGroup("card-film"); });


  // Detailed Page Sidebar Display Title when scrolling
  const $title = $('.js-inner-list .title');
  const contentOffset = $('.js-inner-content-wrapper').offset().top;

  $(window).on('scroll', function () {
    if ($(window).scrollTop() > contentOffset - 100) {
      $title.addClass('visible');
    } else {
      $title.removeClass('visible');
    }
  });

  // Detailed Page - Update the active class when the link is click
  $('.js-link .inner-link').on('click', function () {
  $('.js-link .inner-item').removeClass('active');
  $(this).closest('li').addClass('active');
  });
});



document.addEventListener("DOMContentLoaded", function () {
  const burger = document.getElementById('burger-toggle');
  const menu = document.getElementById('mobile-menu');

  // burger.addEventListener('click', () => {
  //   menu.classList.toggle('open');
  //   console.log('hey');
  // });

  $("#burger-toggle").click(function () {
    $("#mobile-menu").addClass("open");
    console.log("hey");
  });


  let clickCount = 0;
  $("#see-more").click(function () {
    clickCount++;
    if (clickCount === 1) {
      $(".card.card-2").addClass("show");
    } else if (clickCount === 2) {
      $(".card.card-3").addClass("show");
      $(this).hide();
    }
  });


  const swiper = new Swiper(".swiper-container", {
    slidesPerView: 2,
    slidesPerColumn: 2,
    centeredSlides: true,
    spaceBetween: 30,
    loop: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      320: {
        // navigation: none,
        pagination: true,
        slidesPerView: 1,
      }
    }
  });

  let activeJobCat = "";
  function filterJobGroup(group) {
    if (activeJobCat !== group) {
      $(".swiper-slide.job").hide(); // hide all
      $(".swiper-slide.job." + group).show(); // show filtered
      swiper.update(); // Update Swiper layout
      activeJobCat = group;
    }
  }

  $(".cat-job-all").click(function () {
    $(".swiper-slide.job").show();
      swiper.update();
      activeJobCat = "all";
  });

  $(".cat-job-mech").click(function () {
    filterJobGroup("job-mech");
  });

  $(".cat-job-sales").click(function () {
    filterJobGroup("job-sales");
  });

  $(".cat-job-accnt").click(function () {
    filterJobGroup("job-accnt");
  });

  $(".cat-job-marketers").click(function () {
    filterJobGroup("job-marketers");
  });

  function truncateText(selector, maxLength) {
    document.querySelectorAll(selector).forEach(el => {
      const text = el.textContent.trim();

      if (text.length > maxLength) {
        let truncated = text.substring(0, maxLength);
        truncated = truncated.substring(0, truncated.lastIndexOf(" ")) + "...";
        el.textContent = truncated;
      }
    });
  }
  truncateText(".article-description", 104);

  function truncateTitle(selector, maxLength) {
    document.querySelectorAll(selector).forEach(el => {
      const text = el.textContent.trim();

      if (text.length > maxLength) {
        let truncated = text.substring(0, maxLength);
        truncated = truncated.substring(0, truncated.lastIndexOf(" ")) + "...";
        el.textContent = truncated;
      }
    });
  }
  truncateTitle(".article-title", 55);
});


window.addEventListener('scroll', () => {
  const windowHeight = window.innerHeight;
  const maxOffset = 220;
  const posMaxOffset = 30;

  // Handle hero section - increasing from 0 to positive
  const hero = document.querySelector('.hero.full-width-bg');
  if (hero) {
    const rect = hero.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < windowHeight) {
      const scrollPosition = window.scrollY;
      const offset = Math.min(scrollPosition / 3, maxOffset);
      hero.style.setProperty('--parallax-offset', `${offset}px`);
    }
  }

  // Handle other sections - increasing from -280 towards 0
  const sections = document.querySelectorAll('.full-width-bg:not(.hero)');

  sections.forEach(section => {
    const rect = section.getBoundingClientRect();

    if (rect.bottom > 0 && rect.top < windowHeight) {
      const elementPosition = rect.top;

      const startValue = -284;
      const endValue = 0;
      const range = endValue - startValue; // NOTE: this is now positive (−30 - (−284) = 254)

      const normalizedPosition = 1 - Math.max(0, Math.min(1, elementPosition / windowHeight));

      const offset = startValue + (normalizedPosition * range);

      section.style.setProperty('--parallax-offset', `${offset}px`);
    }
  });
});






const counters = document.querySelectorAll(".counter");

counters.forEach((counter) => {
  counter.innerText = "0";
  const updateCounter = () => {
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText;
    const increment = target / 4000;
    if (count < target) {
      counter.innerText = `${Math.ceil(count + increment)}`;
      setTimeout(updateCounter, 1);
    } else counter.innerText = target;
  };
  updateCounter();
});
