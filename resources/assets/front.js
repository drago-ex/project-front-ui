// these JS + SCSS will be automatically available after installing the package
// the full Bootstrap (drago-ui/widget imports it too) registers the data attributes of all
// components, e.g. the navbar collapse; a bootstrap/js/dist/* copy beside it would register them twice
import 'bootstrap';
import { registerNajaExtensions } from './core/base.js';
import CommentReply from './naja/comment-reply.js';

// Naja extensions of drago-ui and drago-ex
import { ErrorToastHandler, SpinnerHandler, SubmitDisableHandler, ToastHandler } from 'drago-ui/widget';
import TexyToolbar from 'drago-texy-toolbar';
import { initCopyCode } from 'drago-texy-toolbar/copy-code';

// compostrap: the theme switch (the button of a visitor, the menu of a signed-in user) and Esc for the CSS tooltips
import { ThemeSwitcher } from 'compostrap/theme-switcher';
import { CssTooltip } from 'compostrap/tooltip';

// page styles
import './front.scss';

new ThemeSwitcher({ lightIcon: 'bi bi-sun', darkIcon: 'bi bi-moon' }).initialize();
CssTooltip.init();
document.addEventListener('DOMContentLoaded', () => initCopyCode({ label: 'Copy' }));

registerNajaExtensions(
	ErrorToastHandler,
	SpinnerHandler,
	SubmitDisableHandler,
	ToastHandler,
	TexyToolbar,
	CommentReply
);
