// Shared LinkedIn badge: a fixed link in the bottom-left corner.
// Include this script on any page (<script src="javascript/linkedin-badge.js" defer>)
// to get the badge; styles live under "LinkedIn badge" in css/style.css.
(() => {
  const PROFILE_URL = "https://www.linkedin.com/in/josephdonahue/";
  const LABEL = "Connect with me on LinkedIn.";

  if (document.querySelector(".linkedin-badge")) return;

  const link = document.createElement("a");
  link.className = "linkedin-badge";
  link.href = PROFILE_URL;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", `${LABEL} (opens in a new tab)`);
  link.setAttribute("aria-describedby", "linkedin-badge-tip");
  link.innerHTML = `
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.913 1.637-1.872 3.37-1.872 3.601 0 4.267 2.37 4.267 4.892v4.871zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
    <span class="linkedin-badge-tip" id="linkedin-badge-tip" role="tooltip">${LABEL}</span>
  `;

  document.body.append(link);
  document.documentElement.classList.add("has-linkedin-badge");
})();
