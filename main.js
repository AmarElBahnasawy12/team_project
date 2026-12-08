
    let menu_btn = document.getElementById("menu_btn");
    let nav_small = document.querySelector(".nav_small");

    menu_btn.onclick = function () {
        if (nav_small.classList.contains("active")) {
            nav_small.classList.remove("active");
        } else {
            nav_small.classList.add("active");
        }
    };


