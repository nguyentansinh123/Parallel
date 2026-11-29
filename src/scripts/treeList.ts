const MAIN_CONTENT_RATIO_THRESHOLD = 0.6;

let root = document.body;

let visibleTotalTextLength = root.innerText.length;
let thresHoldOfTextLength = visibleTotalTextLength * MAIN_CONTENT_RATIO_THRESHOLD

console.log("this is total length");
console.log(visibleTotalTextLength);

/*
 * Base Algorithm
 *
 * The algorithm uses Depth-First Search (DFS) to traverse the DOM tree
 * and calculate the text length of each subtree.
 *
 * If a subtree contains at least 60% of the total visible text on the
 * webpage, it is considered a potential candidate for the main content.
 *
 * The goal is to distinguish the main content from irrelevant elements
 * such as navigation bars, sidebars, advertisements, and footers.
 *
 * Limitations:
 * The 60% threshold is a heuristic and may not work reliably across
 * all websites, especially social media platforms such as Reddit
 * and Facebook, where content is distributed across multiple elements.
 *
 * Future Improvements:
 * Extend the algorithm with additional detection strategies and
 * website-specific rules to support different page structures.
 */

function findMainContentNode(root: Node): Node | null {
    
    let res : Node | null = null

    function dfs(node: Node | null): number{
        
        if (!node){
            return 0
        }
        
        let currLen = 0
        
        if (node.nodeType == Node.TEXT_NODE){
            currLen = node.textContent?.length ?? 0
        }
        
        let leftLen = dfs(node.firstChild)
        
        let halfSubTree = leftLen + currLen

        if (
            res === null &&
            node.nodeType === Node.ELEMENT_NODE &&
            halfSubTree >= thresHoldOfTextLength
        ) {
            res = node;
        }
        
        let rightLen = dfs(node.nextSibling)
        
        let wholeSubTree = halfSubTree + rightLen

        return wholeSubTree
        
    }
    dfs(root)
    
  return res;
}

// Lấy node con ra để dùng nếu node hiện tại chưa phaỉ là điểm đến cuối cùng
function getContentChildren(parent: Node): HTMLElement[] {
  return Array.from(parent.childNodes).filter(
    (node): node is HTMLElement =>
      node instanceof HTMLElement && Boolean(node.textContent?.trim()),
  )
}


// Identify the node containing the main content of the webpage.
let majorityTextNode = findMainContentNode(root)
console.log(majorityTextNode);

if (majorityTextNode?.hasChildNodes){
    let arr = getContentChildren(majorityTextNode)
    
    while (arr.length === 1 && arr[0].matches("main, article, section, div")){
            const children = getContentChildren(arr[0])
            if (children.length === 0) break

            arr = children
    }


    for (const node of arr){
        
        // Skip empty or whitespace-only nodes.
        if (!node.textContent?.trim()) {
            continue;
        }
        let nodeName = node.nodeName
        
        let styleOfTheBox = getStyleOfTheBox(node)
        let box = createABox(nodeName, styleOfTheBox)
        node.appendChild(box)
        

    }
}

