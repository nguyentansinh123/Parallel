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

function goFromElementToChild(root: Node): number {

    function dfs(node: Node | null): number{
        
        if (!node){
            return 0
        }
        
        let currLen = 0

        if (node.nodeType === Node.TEXT_NODE) {
            currLen = node.textContent?.length ?? 0;
        }

        let childLen = dfs(node.firstChild)
        
        let subTreeLen = currLen + childLen
        
        console.log(node.nodeName, subTreeLen);
        
        return subTreeLen + dfs(node.nextSibling)
    }
    
  return dfs(root);
}

goFromElementToChild(root)
