import { MODULE, SETTINGS } from './constants.mjs';
import { getRegisteredModules } from './registry.mjs';

/** @type {string[]} Premium modules whose presence implies an active subscription. */
const PREMIUM_MODULES = ['bondsmith', 'interlude', 'mindful-encounters', 'minstrel', 'peddler', 'tenacity'];

/** @type {string} */
export const PATREON_URL = 'https://www.patreon.com/3deathsaves';

/**
 * Whether the Patreon line should be shown to the current user.
 * @returns {boolean}
 */
export function showsSupport() {
  return game.user.isGM && !game.settings.get(MODULE.ID, SETTINGS.SUPPORT_DISMISSED) && !PREMIUM_MODULES.some((id) => game.modules.get(id)?.active);
}

/**
 * Hide the Patreon line for this user for good.
 * @returns {Promise<void>}
 */
export async function dismissSupport() {
  await game.settings.set(MODULE.ID, SETTINGS.SUPPORT_DISMISSED, true);
  for (const element of document.querySelectorAll('.atlas-support')) element.remove();
}

/**
 * Prepend a Patreon support row to every registered free module's settings category.
 * @param {object} _app        The SettingsConfig application
 * @param {HTMLElement} html   The rendered element
 */
export function injectSupportRow(_app, html) {
  if (!showsSupport()) return;
  for (const id of getRegisteredModules().keys()) {
    if (PREMIUM_MODULES.includes(id)) continue;
    const section = html.querySelector(`section[data-category="${id}"]`);
    if (!section || section.querySelector('.atlas-support')) continue;
    section.insertAdjacentHTML(
      'afterbegin',
      `<div class="form-group atlas-support">
        <label>${_loc('ATLAS.Support.Name')}</label>
        <div class="form-fields">
          <button type="button" data-support="open"><img src="modules/${MODULE.ID}/assets/3ds-logo.png" alt="" inert> ${_loc('ATLAS.Support.Label')}</button>
          <button type="button" data-support="dismiss">${_loc('ATLAS.Support.Dismiss')}</button>
        </div>
        <p class="hint">${_loc('ATLAS.Support.Hint')}</p>
      </div>`
    );
    section.querySelector('[data-support="open"]').addEventListener('click', () => window.open(PATREON_URL, '_blank', 'noopener'));
    section.querySelector('[data-support="dismiss"]').addEventListener('click', dismissSupport);
  }
}
