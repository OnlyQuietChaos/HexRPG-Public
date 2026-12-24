
/* ==========================================
   QUIETCHAOS POST BACKGROUND CONTROLLER
   ========================================== */

/* DEFAULT BACKGROUND */

const defaultBackground =
    "https://onlyquietchaos.github.io/HexRPG-Public/post-bg-tony.css";


/* ==========================================
   BACKGROUND ASSIGNMENT
   ========================================== */

const forumID = "318678";
const threadID = "255943";

const backgroundCSS =
    "https://onlyquietchaos.github.io/HexRPG-Public/post-bg-doom.css";


/* ==========================================
   FIND CURRENT THREAD
   ========================================== */

const currentPage = window.location.pathname;

const threadMatch = currentPage.match(
    new RegExp(`^/f/${forumID}/(\\d+)`)
);

const currentThread = threadMatch ? threadMatch[1] : null;


/* ==========================================
   SELECT BACKGROUND
   ========================================== */

const backgroundToLoad = currentThread === threadID
    ? backgroundCSS
    : defaultBackground;


/* ==========================================
   LOAD SELECTED STYLESHEET
   ========================================== */

const stylesheet = document.createElement("link");

stylesheet.rel = "stylesheet";
stylesheet.href = backgroundToLoad;
stylesheet.id = "qc-post-background";

document.head.appendChild(stylesheet);
