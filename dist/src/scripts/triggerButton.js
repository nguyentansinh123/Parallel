"use strict";
let body = document.body;
let modeState = "closed";
let initialize = false;
const onToggleModeState = () => {
    if (modeState === "closed") {
        modeState = "opened";
        if (!initialize) {
            initialize = true;
            initializeTranslation();
        }
        document.querySelectorAll(".theParralelBox").forEach((box) => {
            box.classList.remove("parallel-hidden");
        });
    }
    else {
        modeState = "closed";
        document.querySelectorAll(".theParralelBox").forEach((box) => {
            box.classList.add("parallel-hidden");
        });
    }
};
let imageButton = document.createElement("img");
imageButton.src = browser.runtime.getURL("images/sideicon.png");
imageButton.classList.add("trigger_img");
imageButton.addEventListener("click", onToggleModeState);
body.appendChild(imageButton);
