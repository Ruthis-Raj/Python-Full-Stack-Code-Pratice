document.querySelectorAll('.navbar a').forEach(function (a) {
    a.addEventListener('click', function () {
        document.getElementById('menu-toggle').checked = false;
    });
});