/**
 * Split Navigation Script (Readable Version)
 * Original: willmyethewebsiteguy / splitNav
 */

(function () {
  /**
   * Move SplitNav stylesheet to the top of <head>
   * (ensures styles load before header renders)
   */
  (function moveStylesheetToTop() {
    const splitNavCSS = document.querySelector('link[href*="/SplitNav"]');
    if (!splitNavCSS) return;

    document.head.prepend(splitNavCSS);
  })();

  // Main header element
  const header = document.querySelector("#header");
  if (!header) return;

  // Desktop navigation list
  const navList = header.querySelector(
    ".header-display-desktop .header-nav-list"
  );

  // Number of links to move to the right
  const computedStyles = window.getComputedStyle(header);
  const rightNavCount = parseInt(
    computedStyles.getPropertyValue("--right-nav-links")
  );

  // Select last N nav items
  const itemsToMove = navList.querySelectorAll(
    `:scope > *:nth-of-type(n+${
      navList.children.length - rightNavCount + 1
    })`
  );

  // Right-side header actions container
  const rightHeaderActions = header.querySelector(".header-actions--right");

  // Mark header as split-nav enabled
  header.classList.add("wm-split-nav");

  /**
   * Create right navigation container
   */
  const rightNavHTML = `
    <div class="header-nav">
      <div class="header-nav-wrapper header-nav-wrapper--right">
        <nav class="header-nav-list header-nav-list--right"></nav>
      </div>
    </div>
  `;

  // Insert right nav into header
  rightHeaderActions.insertAdjacentHTML("afterbegin", rightNavHTML);

  const rightNavList = rightHeaderActions.querySelector(
    ".header-nav-list--right"
  );

  // Move selected nav items to right nav
  itemsToMove.forEach(item => {
    rightNavList.appendChild(item);
  });

  /**
   * Flexbox gap support detection
   */
  function flexGapSupported() {
    const test = document.createElement("div");
    test.style.display = "flex";
    test.style.flexDirection = "column";
    test.style.rowGap = "1px";

    test.appendChild(document.createElement("div"));
    test.appendChild(document.createElement("div"));

    document.body.appendChild(test);
    const supported = test.scrollHeight === 1;
    test.parentNode.removeChild(test);

    return supported;
  }

  /**
   * Fallback if flexbox gap is NOT supported
   */
  if (!flexGapSupported()) {
    document.body.classList.add("no-flexbox-gap");

    const styles = window.getComputedStyle(header);
    let leftAlign = styles.getPropertyValue("--left-alignment");
    let rightAlign = styles.getPropertyValue("--right-alignment");

    // Convert readable values to flexbox values
    if (leftAlign === "right") leftAlign = "flex-end";
    if (leftAlign === "left") leftAlign = "flex-start";

    if (rightAlign === "right") rightAlign = "flex-end";
    if (rightAlign === "left") rightAlign = "flex-start";

    header.style.setProperty("--left-alignment", leftAlign);
    header.style.setProperty("--right-alignment", rightAlign);
  }
})();
