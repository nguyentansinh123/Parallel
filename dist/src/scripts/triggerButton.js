"use strict";
let body = document.body;
let imageButton = document.createElement("img");
imageButton.src = browser.runtime.getURL("images/sideicon.png");
imageButton.classList.add("trigger_img");
body.appendChild(imageButton);
