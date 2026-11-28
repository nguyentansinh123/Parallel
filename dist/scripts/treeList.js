"use strict";
let walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
    const node = walker.currentNode;
    let content = node.textContent;
    if (!content) {
        console.log("no content here");
    }
    else {
        console.log(node.textContent);
        console.log(node.parentElement);
    }
}
