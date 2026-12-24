
/* ==========================================
   QUIETCHAOS POST BACKGROUND CONTROLLER
   ========================================== */

/* DEFAULT BACKGROUND */

const defaultBackground =
    "https://onlyquietchaos.github.io/HexRPG-Public/post-bg-tony.css";


/* ==========================================
   FORUM ID
   ========================================== */

const forumID = "318678";


/* ==========================================
   BACKGROUND ASSIGNMENTS
   ========================================== */

const backgroundAssignments = [

    {
        threadIDs: ["255979", "255978"],
        css: "https://onlyquietchaos.github.io/HexRPG-Public/post-bg-doom.css"
    },

    {
        threadIDs: ["255940"],
        css: "https://onlyquietchaos.github.io/HexRPG-Public/post-bg-minions.css"
    },

    /*
    COPY THIS BLOCK TO ADD ANOTHER BACKGROUND:

    {
        threadIDs: ["THREAD_ID_1", "THREAD_ID_2"],
        css: "YOUR_CSS_FILE_LINK"
    },

    */

];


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

const selectedBackground = backgroundAssignments.find(
    background => background.threadIDs.includes(currentThread)
);

const backgroundToLoad = selectedBackground
    ? selectedBackground.css
    : defaultBackground;


/* ==========================================
   LOAD SELECTED STYLESHEET
   ========================================== */

const oldStylesheet = document.getElementById("qc-post-background");

if (oldStylesheet) {
    oldStylesheet.remove();
}

const stylesheet = document.createElement("link");

stylesheet.rel = "stylesheet";
stylesheet.href = backgroundToLoad;
stylesheet.id = "qc-post-background";

document.head.appendChild(stylesheet);
