import { initScrollReset, initAnimations } from "./animations.js";
import { initTheme } from "./theme.js";
import { initMobileMenu } from "./menu.js";
import { initNavbarScroll } from "./navbar.js";
import { initModal } from "./modal.js";
import { initTypewriter } from "./typewriter.js";
import { initI18n } from "./i18n.js";

initScrollReset();
initAnimations();
initTheme();
initMobileMenu();
initNavbarScroll();
initModal();
initI18n(initTypewriter());
