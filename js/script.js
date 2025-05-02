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
});