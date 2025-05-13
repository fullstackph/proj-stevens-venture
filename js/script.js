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





