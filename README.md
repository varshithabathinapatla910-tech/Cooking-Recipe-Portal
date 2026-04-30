class TrieNode {
    constructor() {
        this.children = {};
        this.isEndOfWord = false;
        this.recipes = []; // Store up to 5 matching recipes for quick autocomplete
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode();
    }

    insert(word, recipe) {
        if (!word) return;
        word = word.toLowerCase();
        let node = this.root;
        
        for (let char of word) {
            if (!node.children[char]) {
                node.children[char] = new TrieNode();
            }
            node = node.children[char];
            
            // Store recipes at intermediate nodes so we don't have to traverse entire subtrees on search
            // We store all matches so the user can scroll through the full list in the UI
            if (!node.recipes.find(r => r.id === recipe.id)) {
                node.recipes.push(recipe);
            }
        }
        node.isEndOfWord = true;
    }

    searchPrefix(prefix) {
        if (!prefix) return [];
        prefix = prefix.toLowerCase();
        let node = this.root;
        
        for (let char of prefix) {
            if (!node.children[char]) {
                return []; // Prefix not found
            }
            node = node.children[char];
        }
        
        return node.recipes;
    }
}

module.exports = Trie;
