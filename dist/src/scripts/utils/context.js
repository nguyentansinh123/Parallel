"use strict";
/**
 * This will be for future context loading
 */
const grabingContext = (e) => {
    if (e instanceof HTMLElement) {
        console.log(e.innerText);
    }
};
