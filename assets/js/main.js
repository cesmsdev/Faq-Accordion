const items = document.querySelectorAll(".content-item");

items.forEach(item => {
    item.addEventListener("toggle", () => {
        const icon = item.querySelector(".content-item_title img");

        if (item.open) {
            // Close all other open items
            items.forEach(other => {
                if (other !== item && other.open) {
                    other.removeAttribute("open");
                }
            });
            icon.src = "assets/images/icon-minus.svg";
        } else {
            icon.src = "assets/images/icon-plus.svg";
        }
    });
});
