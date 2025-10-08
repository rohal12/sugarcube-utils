
Passage.prototype.metadata = {};
Story.filter(function (p) {
    return p.tags.includes("metadata");
}).forEach(function (p) {
    let passage_name = p.name.replace(" metadata", "");
    if (Story.has(passage_name)) {
        Story.get(passage_name).metadata = JSON.parse(p.text);
    }
});