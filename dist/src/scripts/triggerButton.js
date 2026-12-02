"use strict";
let body = document.body;
let modeState = "closed";
let initialize = false;
const onToggleModeState = () => {
    if (modeState === "closed") {
        modeState = "opened";
        if (!initialize) {
            initialize = true;
            initializeTranslation().catch(console.error);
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
// need review
const extensionRuntime = typeof browser !== "undefined" && browser.runtime ? browser.runtime : chrome.runtime;
imageButton.src = extensionRuntime.getURL("images/sideicon.png");
imageButton.classList.add("trigger_img");
imageButton.addEventListener("click", onToggleModeState);
body.appendChild(imageButton);
