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
    const $title = $('.project-list .title');
    const contentOffset = $('.project-content-wrapper').offset().top;
  
    $(window).on('scroll', function () {
      if ($(window).scrollTop() > contentOffset - 100) {
        $title.addClass('visible');
      } else {
        $title.removeClass('visible');
      }
    });


    // Detailed Page - Update the active class when the link is click
    $('.project-link').on('click', function () {
    $('.project-item').removeClass('active');
    $(this).closest('li').addClass('active');
  });

});