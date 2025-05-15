$(document).ready(function () {
  // CARDS FILTER
  let activeCat = "all";
  let cardsPerBatch = 6;
  let visibleCount = 0;
  
  function updateSeeMoreButton(filteredCards) {
    if (visibleCount >= filteredCards.length) {
      $("#see-more").hide();
    } else {
      $("#see-more").show();
    }
  }
  
  function showNextBatch(filteredCards) {
    const toShow = filteredCards.slice(visibleCount, visibleCount + cardsPerBatch);
    toShow.show();
    visibleCount += toShow.length;
    updateSeeMoreButton(filteredCards);
  }
  
  function filterCards(categoryClass) {
    let allCards = $("#cards .card");
    let filteredCards = [];
  
    if (categoryClass === "all") {
      allCards.hide();
      filteredCards = allCards;
    } else {
      allCards.hide();
      filteredCards = allCards.filter("." + categoryClass);
    }
  
    visibleCount = 0;
    showNextBatch(filteredCards);
    activeCat = categoryClass;
  }
  
  // Category button click handlers
  $(".cat").click(function () {
    const categoryMap = {
      "cat-all": "all",
      "cat-tech": "card-tech",
      "cat-auto": "card-auto",
      "cat-inv": "card-inv",
      "cat-rent": "card-rent",
      "cat-sta": "card-sta",
      "cat-film": "card-film",
    };
  
    const classList = $(this).attr("class").split(" ");
    const matchedClass = classList.find(cls => categoryMap[cls]);
    const selectedCategory = categoryMap[matchedClass];
  
    $(".cat").removeClass("active");
    $(this).addClass("active");
  
    filterCards(selectedCategory);
  });
  // CARDS FILTER
  
  // CARDS SEE MORE
$("#see-more").click(function () {
  const currentFiltered = activeCat === "all"
    ? $("#cards .card")
    : $("#cards .card." + activeCat);

  showNextBatch(currentFiltered);
});

$(document).ready(function () {
  $(".cat-all").addClass("active");
  filterCards("all");
});
// CARDS SEE MORE


  
//JOB FILTER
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
      992: {
        slidesPerView: 2.6,
        pagination: {
          el: "",
        },
      },
      767: {
        slidesPerView: 1.2,
        pagination: {
          el: ".swiper-pagination",
        },
      },
      320: {
        slidesPerView: 1.1,
        pagination: {
          el: ".swiper-pagination",
        },
      },
    },
  });
  
  // JOB Category Filter
  let activeJobCat = "";

  function setActiveJobButton(selector) {
    $(".cat").removeClass("active");
    $(selector).addClass("active");
  }
  
  function filterJobGroup(group, buttonSelector) {
    if (activeJobCat !== group) {
      $(".swiper-slide.job").hide();
      $(".swiper-slide.job." + group).show();
      swiper.update();
      activeJobCat = group;
      setActiveJobButton(buttonSelector);
    }
  }
  
  $(".cat-job-all").click(function () {
    $(".swiper-slide.job").show();
    swiper.update();
    activeJobCat = "all";
    setActiveJobButton(".cat-job-all");
  });
  $(".cat-job-mech").click(function () {
    filterJobGroup("job-mech", ".cat-job-mech");
  });
  $(".cat-job-sales").click(function () {
    filterJobGroup("job-sales", ".cat-job-sales");
  });
  $(".cat-job-accnt").click(function () {
    filterJobGroup("job-accnt", ".cat-job-accnt");
  });
  $(".cat-job-marketers").click(function () {
    filterJobGroup("job-marketers", ".cat-job-marketers");
  });
  
  // Set default active state
    setActiveJobButton(".cat-job-all");
 //JOB FILTER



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
  // HEADER DROPDOWN ON MOBILE
  const menuToggle = document.getElementById('dropHeader');
  const main = document.querySelector('main');
  const body = document.body;

  let menuOpen = false;

  $(menuToggle).click(function () {
    menuOpen = !menuOpen;
    main.classList.toggle('blur', menuOpen);
    body.classList.toggle('blur', menuOpen);
  });
  // HEADER DROPDOWN ON MOBILE


  // Article Swiper
  const swiperArticle = new Swiper(".swiper-article-container", {
    slidesPerView: 2,
    spaceBetween: 30,
    allowTouchMove: false,
    breakpoints: {
      992: {
        slidesPerView: 3,
        pagination: {
          el: "",
        },
      },
      767: {
        pagination: {
          el: ".swiper-pagination",
        },
        slidesPerView: 2,
        allowTouchMove: true,
      },
      320: {
        pagination: {
          el: ".swiper-pagination",
        },
        slidesPerView: 1,
        allowTouchMove: true,
      }
    }
  });

  // Truncate Career Texts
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
  let lastScrollY = window.scrollY;
  const header = document.getElementById("header");
  
  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;
  
    if (currentScrollY > lastScrollY) {
      // Scrolling down
      header.style.transform = "translateY(-100px)";
    } else if (currentScrollY < lastScrollY) {
      // Scrolling up
      header.style.transform = "translateY(0)";
    }

    if (currentScrollY > 0) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  
    lastScrollY = currentScrollY;
  });
  

  const windowHeight = window.innerHeight;
  const maxOffset = 220;
  const posMaxOffset = 30;

  const hero = document.querySelector('.hero.full-width-bg');
  if (hero) {
    const rect = hero.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < windowHeight) {
      const scrollPosition = window.scrollY;
      const offset = Math.min(scrollPosition / 3, maxOffset);
      hero.style.setProperty('--parallax-offset', `${offset}px`);
    }
  }

  const sections = document.querySelectorAll('.full-width-bg:not(.hero)');
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();

    if (rect.bottom > 0 && rect.top < windowHeight) {
      const elementPosition = rect.top;

      const startValue = -284;
      const endValue = 0;
      const range = endValue - startValue;

      const normalizedPosition = 1 - Math.max(0, Math.min(1, elementPosition / windowHeight));

      const offset = startValue + (normalizedPosition * range);

      section.style.setProperty('--parallax-offset', `${offset}px`);
    }
  });
});

  const counters = document.querySelectorAll(".counter");
  const countersSection = document.querySelector(".map-block-counters");
  let hasAnimated = false;

  const duration = 3500; // total animation time
  const frameRate = 40; // ms between updates
  const steps = duration / frameRate;

  const easeInOutSine = (t) => {
    return -(Math.cos(Math.PI * t) - 1) / 2;
  };

  const runCounter = (counter) => {
    const target = +counter.getAttribute("data-target");
  let step = 0;

    const updateCounter = () => {
      const progress = step / steps;
  const easedProgress = easeInOutSine(progress);
  const current = Math.round(target * easedProgress);
  counter.innerText = current;

  if (step < steps) {
    step++;
  setTimeout(updateCounter, frameRate);
      } else {
    counter.innerText = target;
      }
    };

  updateCounter();
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        counters.forEach(counter => runCounter(counter));
        hasAnimated = true;
        observer.unobserve(countersSection);
      }
    });
  }, {
    threshold: 0.3
  });

  if (countersSection) {
    observer.observe(countersSection);
  }


