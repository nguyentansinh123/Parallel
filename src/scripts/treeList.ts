const MAIN_CONTENT_RATIO_THRESHOLD = 0.6;

let root = document.body;

let visibleTotalTextLength = root.innerText.length;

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
    
    const subtreeLengths = new Map<Node, number>()

    function dfs(node: Node | null): number{
        
        if (!node){
            return 0
        }

        if (node instanceof Element && node.matches(EXCLUDED_SELECTORS)) {
            return dfs(node.nextSibling)
        }
        
        let ownTextLen = 0
        
        if (node.nodeType == Node.TEXT_NODE){
            ownTextLen = node.textContent?.length ?? 0
        }
        
        let childrenTextLength = dfs(node.firstChild)
        
        let subtreeTextLength = childrenTextLength + ownTextLen 
        
        if (node.nodeType === Node.ELEMENT_NODE) {
            subtreeLengths.set(node, subtreeTextLength)
        }

        let siblingTextLen = dfs(node.nextSibling)
        
        let subTreeAndSiblingLength = subtreeTextLength + siblingTextLen 

        return subTreeAndSiblingLength 
        
    }
    let totalTextLength = dfs(root)
    
    const threshold =  totalTextLength * MAIN_CONTENT_RATIO_THRESHOLD
    
    if (totalTextLength === 0){
        return null
    }
    
    for (const [node, length] of subtreeLengths){
        if (length >= threshold){
            return node
        }
    }
    
    
  return null;
}

// Lấy node con ra để dùng nếu node hiện tại chưa phaỉ là điểm đến cuối cùng
function getContentChildren(parent: Node): HTMLElement[] {
  return Array.from(parent.childNodes).filter(
    (node): node is HTMLElement =>
        node instanceof HTMLElement &&
        !node.matches(EXCLUDED_SELECTORS) &&
        Boolean(node.textContent?.trim()),
  )
}

const HIGH_TRUST_SELECTORS = [
    "main",
    '[role="main"]',
    "article",
    '[role="article"]',
];


const EXCLUDED_SELECTORS = [
    // Navigation
    "nav",
    "aside",
    "#sidebar",
    ".sidebar",
    ".sidebar-scrollbox",
    "[role='navigation']",
    "[role='complementary']",
    // Non-content elements
    "script",
    "style",
    "noscript",
    "footer",
    "svg",
    "[hidden]",
].join(",");

const EXCLUDED_CODEBLOCK_TAGS = [
  "pre",
  "code",
  "script",
  "style",
  "noscript",
  "svg",
  "textarea",
  "input",
  "kbd",
  "samp",
].join(", ");


const initializeTranslation = async () => {

// Identify the node containing the main content of the webpage.
let majorityTextNode = findMainContentNode(root)
console.log("this is the majorityTextNode",majorityTextNode);

if (majorityTextNode != null){
    grabingContext(majorityTextNode)
}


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
        if (!node.matches(EXCLUDED_CODEBLOCK_TAGS)){
            const content = await requestTranslation(node.textContent)
            let styleOfTheBox = getStyleOfTheBox(node)
            let box = createABox(nodeName, styleOfTheBox, content)
            node.appendChild(box)
        }
        
        

    }
}
}


