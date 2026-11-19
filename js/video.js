const button = document.getElementById("load-video");
const container = document.getElementById("video-container");

button.addEventListener("click", () => {
    const iframe = document.createElement("iframe");

    iframe.src = "https://www.youtube-nocookie.com/embed/yyOtPP6tScU";
    iframe.title = "Kevin Sclar playing at Southern Grill";
    iframe.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    iframe.style.width = "100%";
    iframe.style.aspectRatio = "16 / 9";
    iframe.style.border = "0";

    container.replaceChildren(iframe);
    iframe.focus();
});