import { MODULE } from './constants.mjs';
import { getRegisteredModules } from './registry.mjs';

/** @type {string[]} Premium modules whose presence implies an active subscription. */
const PREMIUM_MODULES = ['bondsmith', 'interlude', 'mindful-encounters', 'minstrel', 'peddler', 'tenacity'];

/**
 * Prepend a Patreon support row to every registered free module's settings category.
 * @param {object} _app        The SettingsConfig application
 * @param {HTMLElement} html   The rendered element
 */
export function injectSupportRow(_app, html) {
  if (!game.user.isGM || PREMIUM_MODULES.some((id) => game.modules.get(id)?.active)) return;
  for (const id of getRegisteredModules().keys()) {
    if (PREMIUM_MODULES.includes(id)) continue;
    const section = html.querySelector(`section[data-category="${id}"]`);
    if (!section || section.querySelector('.atlas-support')) continue;
    section.insertAdjacentHTML(
      'afterbegin',
      `<div class="form-group atlas-support">
        <label>${_loc('ATLAS.Support.Name')}</label>
        <div class="form-fields">
          <button type="button"><img src="modules/${MODULE.ID}/assets/3ds-logo.png" alt="" inert> ${_loc('ATLAS.Support.Label')}</button>
        </div>
        <p class="hint">${_loc('ATLAS.Support.Hint')}</p>
      </div>`
    );
    section.querySelector('.atlas-support button').addEventListener('click', () => window.open('https://www.patreon.com/3deathsaves', '_blank', 'noopener'));
  }
}
