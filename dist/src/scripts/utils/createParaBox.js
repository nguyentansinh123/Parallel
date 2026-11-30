"use strict";
// Retrieve the computed styles of an HTML element to replicate
// its appearance when inserting translated content below it.
function getStyleOfTheBox(ele) {
    if (ele instanceof HTMLElement) {
        const style = window.getComputedStyle(ele);
        return style;
    }
    /*
      TODO:
      This might cause some font errror and stuff
      */
    return window.getComputedStyle(ele.parentElement ?? document.body);
}
const generateBoxColor = (backgroundColor, textColor) => {
    return `color-mix(in srgb, ${backgroundColor} 94%, ${textColor} 6%)`;
};
const createABox = (t, styleOfTheBox) => {
    let box = document.createElement(t);
    box.classList.add("theParralelBox");
    box.textContent = "This is the demo one";
    // TODO: Adjust dimensions according to length of AI translation or summary
    const properties = [
        // Box dimensions
        "box-sizing",
        // Spacing
        "padding",
        "margin",
        // Typography
        "font-size",
        "font-family",
        "font-weight",
        "font-style",
        "line-height",
        "letter-spacing",
        "word-spacing",
        "text-align",
        "white-space",
        // Border
        "border",
    ];
    // Copy the original element's styles
    for (const property of properties) {
        box.style.setProperty(property, styleOfTheBox.getPropertyValue(property));
    }
    box.style.width = "auto";
    box.style.height = "auto";
    // Customize the translated content's appearance
    box.style.backgroundColor = generateBoxColor(styleOfTheBox.backgroundColor, styleOfTheBox.color);
    box.style.color = styleOfTheBox.color;
    box.style.borderRadius = "5px";
    // console.log(box);
    return box;
};
