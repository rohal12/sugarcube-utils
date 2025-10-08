


const paragraphSelector = `#passages > .passage p`
const unvisitedElementsSelector = `${paragraphSelector}:not(.shown)`
const visibleElementsSelector = `${paragraphSelector}.visible`
const unreadElementsSelector = `${paragraphSelector}:not(.visible):not(.shown)`

// make a paragraph visible and add click event listener
function showParagraph(paragraph) {
  paragraph.addClass('visible').off('.toproceed').on('click.toproceed', readParagraphs)
}

// hide read paragraphs
function readParagraphs() {
    if ($(unreadElementsSelector).length > 0) {
        $(visibleElementsSelector).removeClass('visible').addClass('shown')
    }
}

// show intersecting paragraphs, otherwise hide them.
function handleIntersect(entries, _) {
    entries.forEach((entry) => {
        entry.isIntersecting
            ? showParagraph($(entry.target))
            : $(entry.target).removeClass('visible')
    })
}

const options = {
    root: null,
    rootMargin: '0px',
    threshold: 0.9, // 90% of the paragraph is visible
}
const observer = new IntersectionObserver(handleIntersect, options)

function observe() {
    observer.disconnect()
    document
        .querySelectorAll(unvisitedElementsSelector) // paragraphs that are not visible
        .forEach((paragraph) => observer.observe(paragraph))
}

$(document).on(':passageend', observe)

$(document).on(':passagestart', function (_) {
    observer.disconnect()
})

/*
MutationObserver for page resizes
*/

// Select and cache the node that will be observed for mutations
const targetNode = document.getElementById('passages')

// Options for the observer (which mutations to observe)
const config = { attributes: true, childList: true, subtree: true }
const callback = (_mutationList, _observer) => {
    setTimeout(() => observe(), Engine.DOM_DELAY)
}
const mutationObserver = new MutationObserver(callback)

// Start observing the target node for configured mutations
mutationObserver.observe(targetNode, config)
