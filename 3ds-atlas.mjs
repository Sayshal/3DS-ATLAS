import { exposeApi } from './scripts/api.mjs';
import { HOOKS, MODULE } from './scripts/constants.mjs';
import { register } from './scripts/registry.mjs';
import { initializeRelay } from './scripts/relay.mjs';
import ATLASSettings from './scripts/settings.mjs';
import { injectSupportRow } from './scripts/support.mjs';
import { applyModuleTheme, initializeThemes, syncDetachedWindow } from './scripts/theme/theme-engine.mjs';
import { brandUpdateChat, checkForUpdates } from './scripts/updates/update-checker.mjs';
import { initializeLogger, log } from './scripts/utils/logger.mjs';
import './styles/global.css';
import './styles/theme.css';

Hooks.once('init', () => {
  exposeApi();
  ATLASSettings.registerSettings();
  register(MODULE.ID, { github: 'Sayshal/3ds-atlas', theme: { scope: '.atlas' } });
  foundry.applications.handlebars.loadTemplates([`modules/${MODULE.ID}/templates/theme-config/select.hbs`]);
});

Hooks.once('ready', async () => {
  initializeLogger();
  initializeRelay();
  initializeThemes();
  Hooks.callAll(HOOKS.READY);
  await checkForUpdates();
  log(3, '3DS:ATLAS ready.');
});

Hooks.on(HOOKS.REGISTERED, (entry) => applyModuleTheme(entry.id));
Hooks.on('renderChatMessageHTML', brandUpdateChat);
Hooks.on('dnd5e.renderChatMessage', brandUpdateChat);
Hooks.on('renderSettingsConfig', injectSupportRow);
Hooks.on('openDetachedWindow', (_id, win) => syncDetachedWindow(win));
