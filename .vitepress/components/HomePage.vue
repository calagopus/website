<script setup lang="ts">
import {
  faCircleArrowRight,
  faClockRotateLeft,
  faCode,
  faTableColumns,
  faUserGroup,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { withBase } from 'vitepress';
import { computed, ref } from 'vue';
import gameImages from '../../web/home/games.webp?w=480;896;1280;1792&quality=92&as=srcset';
import { faqs } from '../data/faqs.ts';
import FeaturedSponsors from './FeaturedSponsors.vue';
import Features from './Features.vue';
import Stats from './Stats.vue';
import CollapsibleSection from './ui/CollapsibleSection.vue';
import SegmentedControl from './ui/SegmentedControl.vue';

const themes = [
  { label: 'Standard', value: 'standard' },
  { label: 'Violet', value: 'violet' },
  { label: 'Mint', value: 'mint' },
];
const theme = ref(themes[0].value);

const fileDocs = '/docs/panel/features/server/files';
const editorFeatures = [
  {
    title: 'Collaborative editing',
    icon: faUserGroup,
    image: '/home/editor.webp',
    alt: 'Alex’s pink cursor and selection in paper.yml alongside the local cursor on line 15',
    text: 'See teammates’ cursors and edits as you work on the same file.',
    href: fileDocs + '#live-collaboration',
  },
  {
    title: 'File history',
    icon: faClockRotateLeft,
    image: '/home/editor-history.webp',
    alt: 'Changes between revision 10 of paper.yml and the current file, with the option to restore the revision',
    text: 'Compare revisions and bring an earlier version back into the editor.',
    href: fileDocs + '#file-history',
  },
  {
    title: 'VS Code integration',
    icon: faCode,
    image: '/home/editor-vscode.webp',
    alt: 'The file manager’s Connect menu with the VS Code option highlighted',
    text: 'Choose Connect via VS Code to open your server as a workspace.',
    href: '/docs/integrations/vscode',
  },
  {
    title: 'Split view',
    icon: faTableColumns,
    image: '/home/editor-split.webp',
    alt: 'The paper.yml and bukkit.yml configuration files open side by side in separate editor panes',
    text: 'Keep two files side by side and drag tabs between panes.',
    href: fileDocs + '#editor-panes',
  },
];
const editorIndex = ref(0);
const editorPreview = ref<HTMLButtonElement | null>(null);
const activeEditorFeature = computed(() => editorFeatures[editorIndex.value]);

function selectEditorFeature(index: number) {
  editorIndex.value = index;
  const preview = editorPreview.value;
  if (preview && preview.getBoundingClientRect().top < Number.parseFloat(getComputedStyle(preview).scrollMarginTop)) {
    preview.scrollIntoView({ block: 'start' });
  }
}
</script>

<template>
  <main class="landing" data-image-gallery>
    <section class="intro">
      <h1>Calagopus - Open-Source <br />Server Control Panel</h1>
      <p>Deploy and manage apps, bots and game servers from one self-hosted dashboard.</p>
      <div class="site-actions">
        <a href="https://demo.calagopus.com">Live Demo</a>
        <a class="start" href="/docs/panel/installation/"><FontAwesomeIcon :icon="faCircleArrowRight" /> Get Started</a>
      </div>
      <button class="console" type="button" aria-label="Enlarge server console" aria-haspopup="dialog">
        <picture>
          <source
            media="(max-width: 600px)"
            :srcset="withBase('/home/console-mobile.webp')"
            width="860"
            height="1630"
          />
          <img
            :src="withBase('/home/console.webp')"
            width="2720"
            height="1704"
            alt="Live console of a running Minecraft server in Calagopus"
            fetchpriority="high"
          />
        </picture>
      </button>
    </section>

    <section id="features" class="split">
      <div class="copy">
        <h2>What can you host?</h2>
        <p>
          Run a web app, a Discord bot or a Minecraft server. Each service runs in its own Docker container on Linux.
        </p>
        <p>
          Pick a server template from the <a href="/docs/panel/features/admin/egg-library">egg library</a> or bring your
          existing Pterodactyl eggs.
        </p>
      </div>
      <img
        class="games"
        src="../../web/home/games.webp"
        width="1792"
        height="1160"
        loading="lazy"
        :srcset="gameImages"
        sizes="(max-width: 760px) 90vw, min(60vw, 896px)"
        alt="A selection of games and services including Rust, Minecraft, ARK and Discord"
      />
    </section>

    <section class="split reverse">
      <div class="copy">
        <h2>Link multiple regions to the same panel</h2>
        <p>
          Run servers close to your users. Connect a Wings node in each region and manage them all from one dashboard.
        </p>
        <p>
          Group nodes by <a href="/docs/panel/features/admin/locations">location</a> to share backup settings and
          database hosts across a region.
        </p>
      </div>
      <div
        class="illustration regions"
        role="img"
        aria-label="Example deployment connecting nodes in New York, Frankfurt and Singapore"
      >
        <svg viewBox="0 0 720 300" aria-hidden="true">
          <path
            d="M212 89 Q285 0 377 70 Q500 20 568 167"
            fill="none"
            stroke="#74c0fc"
            stroke-width="2"
            stroke-dasharray="6 5"
          />
          <circle cx="212" cy="89" r="6" />
          <circle cx="377" cy="70" r="6" />
          <circle cx="568" cy="167" r="6" />
        </svg>
        <span>New York</span><span>Frankfurt</span><span>Singapore</span>
      </div>
    </section>

    <Stats />

    <section id="extensions" class="split">
      <div class="copy">
        <h2>Extensions and themes</h2>
        <p>
          Add your own commands to <a href="/docs/panel/extensions/concepts/quick-actions">Quick Actions</a>. In this
          example, a log manager lets your team archive, search and clean up server logs.
        </p>
        <p>
          Build an <a href="/docs/panel/extensions/">extension</a> with a React interface and a Rust backend. Ship
          <a href="/docs/panel/extensions/concepts/theming#theme-variants">custom themes</a> alongside it so each user
          can choose their own colors and layout.
        </p>
      </div>
      <div class="theme-preview" :data-theme="theme">
        <button type="button" aria-label="Enlarge Quick Actions preview" aria-haspopup="dialog">
          <img
            :src="withBase(`/home/theme-${theme}.webp`)"
            width="1240"
            height="664"
            :alt="`Quick Actions in the ${theme} theme with commands to archive, search and purge logs`"
            loading="lazy"
          />
        </button>
        <SegmentedControl v-model="theme" :data="themes" aria-label="Preview a panel theme" />
      </div>
    </section>

    <section class="editor">
      <h2>Edit server files together</h2>
      <button
        id="editor-preview"
        ref="editorPreview"
        type="button"
        :aria-label="'Enlarge ' + activeEditorFeature.title + ' screenshot'"
        aria-haspopup="dialog"
      >
        <img
          :src="withBase(activeEditorFeature.image)"
          width="2720"
          height="1704"
          :alt="activeEditorFeature.alt"
          loading="lazy"
        />
      </button>
      <div class="editor-controls" role="group" aria-label="File editor previews">
        <button
          v-for="(item, index) in editorFeatures"
          :key="item.title"
          type="button"
          aria-controls="editor-preview"
          :aria-pressed="editorIndex === index"
          @click="selectEditorFeature(index)"
        >
          <FontAwesomeIcon :icon="item.icon" />
          {{ item.title }}
        </button>
      </div>
      <p aria-live="polite">
        {{ activeEditorFeature.text }}
        <a :href="withBase(activeEditorFeature.href)" :aria-label="'Read the ' + activeEditorFeature.title + ' guide'"
          >Read the guide</a
        >
      </p>
    </section>

    <section class="split">
      <div class="copy">
        <h2>Network &amp; firewall</h2>
        <p>
          Assign IP addresses and ports to each server. Open your service to the public and restrict admin access to
          your team.
        </p>
        <p>
          Set <a href="/docs/panel/features/server/network/firewall">firewall rules</a> by source, protocol and port.
          Drag them into order to decide which rule takes priority.
        </p>
      </div>
      <button
        class="illustration panel-preview"
        type="button"
        aria-label="Enlarge firewall rules"
        aria-haspopup="dialog"
      >
        <img
          :src="withBase('/home/firewall.webp')"
          width="1222"
          height="690"
          alt="Two allow rules followed by a default deny rule in the server firewall"
          loading="lazy"
        />
      </button>
    </section>

    <section class="split reverse">
      <div class="copy">
        <h2>Schedules</h2>
        <p>Automate weekly maintenance. Run a command, wait for a backup to finish and restart the server.</p>
        <p>
          You can also trigger a <a href="/docs/panel/features/server/schedules">schedule</a> when the server crashes,
          memory usage spikes or a message appears in the console.
        </p>
      </div>
      <button
        class="illustration panel-preview"
        type="button"
        aria-label="Enlarge schedule actions"
        aria-haspopup="dialog"
      >
        <img
          :src="withBase('/home/schedules.webp')"
          width="1638"
          height="932"
          alt="Schedule actions that run save-all, wait for a world backup and restart the server"
          loading="lazy"
        />
      </button>
    </section>

    <section class="split">
      <div class="copy">
        <h2>Backup retention</h2>
        <p>Keep seven daily backups, four weekly backups and three monthly backups.</p>
        <p>
          Set retention rules for each <a href="/docs/panel/features/server/backups#backup-groups">backup group</a>.
          Lock a backup before a big update to keep it even after it falls outside those rules.
        </p>
      </div>
      <button
        class="illustration panel-preview"
        type="button"
        aria-label="Enlarge backup retention settings"
        aria-haspopup="dialog"
      >
        <img
          :src="withBase('/home/backups.webp')"
          width="1638"
          height="932"
          alt="World backups group set to keep seven daily, four weekly and three monthly backups"
          loading="lazy"
        />
      </button>
    </section>

    <section class="split reverse">
      <div class="copy">
        <h2>Team permissions</h2>
        <p>Let moderators read the console and restart the server while keeping commands and files off limits.</p>
        <p>
          Choose <a href="/docs/panel/features/server/subusers">permissions</a> for each teammate on each server. If
          someone needs file access, you can still hide private files and folders.
        </p>
      </div>
      <button
        class="illustration panel-preview"
        type="button"
        aria-label="Enlarge team permissions"
        aria-haspopup="dialog"
      >
        <img
          :src="withBase('/home/permissions.webp')"
          width="1782"
          height="998"
          alt="Permission picker with Read-console, Start and Restart selected"
          loading="lazy"
        />
      </button>
    </section>

    <Features />

    <section class="faq" aria-labelledby="faq-heading">
      <h2 id="faq-heading">Frequently asked questions</h2>
      <CollapsibleSection v-for="faq in faqs" :key="faq.q" :title="faq.q"><p>{{ faq.a }}</p></CollapsibleSection>
      <a href="/docs/about/what-is-calagopus">More about Calagopus</a>
    </section>
    <FeaturedSponsors />
  </main>

  <footer class="home-footer">
    <a class="wordmark" href="/"><img src="/icon.svg" width="56" height="56" alt="" />Calagopus</a>
    <div>
      <h3>Resources</h3>
      <a href="/docs">Documentation</a>
      <a href="/docs/about/security">Security</a>
      <a href="/docs/releases/">Releases</a>
      <a href="/blog/">Blog</a>
      <a href="/llms.txt">llms.txt</a>
    </div>
    <div>
      <h3><a href="/compare/">Compare panels</a></h3>
      <a href="/compare/calagopus-vs-pterodactyl">Calagopus vs Pterodactyl</a>
      <a href="/compare/calagopus-vs-pelican">Calagopus vs Pelican</a>
      <a href="/compare/calagopus-vs-amp">Calagopus vs AMP</a>
    </div>
    <div>
      <h3>Migration guides</h3>
      <a href="/docs/additional/migrations/pterodactyl">From Pterodactyl</a>
      <a href="/docs/additional/migrations/pelican">From Pelican</a>
    </div>
    <div>
      <h3>Community</h3>
      <a href="https://github.com/calagopus">GitHub</a>
      <a href="https://discord.gg/uSM8tvTxBV">Discord</a>
      <a href="mailto:contact@calagopus.com">Contact us</a>
    </div>
    <div class="credits"><span>© Calagopus</span><span>Designed in the EU</span></div>
  </footer>
</template>

<style scoped>
:global(.VPContent.is-home .VPHome) {
  margin-bottom: 0;
}
.landing,
.home-footer {
  --gutter: clamp(20px, 5.25vw, 80px);
  --section-gap: clamp(72px, 7vw, 108px);
  max-width: 1512px;
  margin: 0 auto;
}
.landing > section {
  margin: var(--section-gap) var(--gutter) 0;
  scroll-margin-top: 24px;
}
@media (min-width: 60rem) {
  .landing > section {
    scroll-margin-top: calc(var(--vp-nav-height) + 24px);
  }
}
.landing :deep(h2),
h1 {
  font-family: var(--vp-font-family-base);
  font-weight: 650;
  letter-spacing: -0.03em;
  line-height: 1.18;
  text-wrap: balance;
}
.landing :deep(h2) {
  font-size: var(--heading-size, clamp(28px, 3vw, 44px));
}
:global(.dark .VPContent.is-home) {
  background: #222;
}
:global(.dark .landing) {
  --vp-c-text-1: #fff;
  color: #fff;
}
.faq :deep(summary) {
  color: var(--vp-c-text-1);
}
.wordmark {
  display: flex;
  align-items: center;
  align-self: start;
  font-size: 22px;
  font-weight: 700;
}
.landing .intro {
  margin: 0;
  padding-top: clamp(38px, 4.2vw, 62px);
  text-align: center;
}
h1 {
  padding: 0 16px;
  font-size: min(5vw, 74px);
  font-weight: 700;
}
.intro p {
  margin: 18px auto 28px;
  padding: 0 20px;
  font-size: clamp(16px, 1.35vw, 19px);
  line-height: 1.55;
  text-wrap: balance;
}
.landing button[aria-haspopup='dialog'] {
  cursor: zoom-in;
}
.console,
.editor > button {
  display: block;
  width: 100%;
}
.console {
  margin: clamp(38px, 3.7vw, 54px) auto 0;
  width: 81.5%;
}
.console img {
  width: 100%;
  border-radius: 14px 14px 0 0;
  mask-image: linear-gradient(#000 79%, transparent);
}
@media (max-width: 600px) {
  .console img {
    max-height: 480px;
    object-fit: cover;
    object-position: top;
  }
}
.split {
  display: grid;
  align-items: center;
  --copy-width: 32%;
  grid-template-columns: var(--copy-width) minmax(0, 1fr);
  gap: 5%;
}
.reverse {
  grid-template-columns: minmax(0, 1fr) var(--copy-width);
}
.reverse .copy {
  grid-area: 1 / 2;
}
.copy p,
.editor p,
.faq p {
  color: var(--vp-c-text-2);
  line-height: 1.55;
}
.copy p {
  margin-top: 1.65em;
}
.copy a,
.editor a,
.faq > a {
  color: var(--vp-c-brand-1);
}
.copy a:hover,
.editor a:hover,
.faq > a:hover,
.home-footer a:hover {
  text-decoration: underline;
}
.theme-preview {
  --accent: #326ba1;
  --surface: #142438;
  display: grid;
  justify-items: center;
  gap: clamp(16px, 2vw, 28px);
  border-radius: 20px;
  padding: 6% 6% 4%;
  background: radial-gradient(ellipse at top, var(--accent), var(--surface) 85%);
}
.theme-preview[data-theme='violet'] {
  --accent: #7958ce;
  --surface: #23173e;
}
.theme-preview[data-theme='mint'] {
  --accent: #9de7cd;
  --surface: #276853;
}
.theme-preview > button {
  width: min(100%, 620px);
  border-radius: 10px;
  box-shadow: 0 12px 32px #0004;
  overflow: hidden;
}
.theme-preview img {
  width: 100%;
}
.games,
.illustration {
  width: 100%;
  border-radius: 20px;
  overflow: hidden;
}
.illustration {
  position: relative;
  aspect-ratio: 896 / 580;
  display: grid;
  place-items: center;
  background: radial-gradient(ellipse at center, #183d60, #121b26 77%);
  color: white;
}
.regions::before,
.regions svg {
  position: absolute;
  width: 108%;
  max-width: none;
  aspect-ratio: 720 / 300;
}
.regions::before {
  content: '';
  mask: url('../../web/home/land.svg') center/contain no-repeat;
  background: radial-gradient(#5385b9 1.4px, transparent 1.6px) center/6px 6px;
}
.regions circle {
  fill: #fff;
  stroke: #1c8bff;
  stroke-width: 4;
  filter: drop-shadow(0 0 8px #007bff);
}
.regions span {
  position: absolute;
  transform: translateX(-50%);
  background: #102135e6;
  border: 1px solid #366191;
  border-radius: 6px;
  padding: 4px 9px;
  font-size: clamp(11px, 1.1vw, 15px);
}
.regions span:nth-of-type(1) {
  left: 28%;
  top: 41%;
}
.regions span:nth-of-type(2) {
  left: 52.5%;
  top: 36.5%;
}
.regions span:nth-of-type(3) {
  left: 81%;
  top: 59%;
}
.landing > .usage,
.landing .editor {
  margin-inline: 1.25%;
}
.landing .editor {
  background: linear-gradient(transparent 25%, var(--vp-c-bg-soft));
  border-radius: 18px;
  padding: 0 calc(var(--gutter) - 1.25%) 4.15%;
}
.editor h2,
.faq h2 {
  margin-bottom: 36px;
  text-align: center;
}
.editor img,
.panel-preview img {
  border-radius: 12px;
  width: 100%;
}
.editor > button {
  scroll-margin-top: calc(var(--vp-nav-height) + 12px);
}
@media (min-width: 1001px) {
  .editor > button,
  .editor-controls {
    max-width: max(760px, calc((100svh - var(--vp-nav-height) - 10rem) * 1360 / 852));
    margin-inline: auto;
  }
}
.editor-controls {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-top: 28px;
}
.editor-controls button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 9px;
  background: var(--vp-c-bg);
  font-size: 15px;
  line-height: 1.3;
  font-weight: 550;
  text-wrap: balance;
}
.editor-controls button:hover,
.editor-controls button[aria-pressed='true'] {
  border-color: var(--vp-c-brand-2);
  color: var(--vp-c-brand-1);
}
.editor-controls button[aria-pressed='true'] {
  background: var(--vp-c-brand-soft);
  box-shadow: inset 0 0 0 1px var(--vp-c-brand-2);
}
.editor button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}
.editor p {
  margin-top: 20px;
  text-align: center;
  text-wrap: balance;
}
.editor a {
  white-space: nowrap;
}
.panel-preview {
  background:
    radial-gradient(#47709844 1.3px, transparent 1.4px) center/16px 16px,
    linear-gradient(135deg, #102337, #193c5d 50%, #132131);
}
.panel-preview img {
  width: 94%;
  box-shadow: 0 16px 40px #0005;
}
.landing .faq,
.landing .featured-wrapper {
  margin-inline: auto;
  width: calc(100% - 2 * var(--gutter));
  max-width: 850px;
  padding: 0;
}
.faq > a {
  display: block;
  text-align: center;
  margin-top: 24px;
}
.home-footer {
  display: grid;
  grid-template-columns: 1.4fr repeat(4, 1fr);
  gap: 36px;
  margin: var(--section-gap) auto 16px;
  padding: 48px calc(var(--gutter) - 16px) 20px;
  width: calc(100% - 32px);
  max-width: 1476px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 14px;
}
.home-footer h3 {
  font-weight: 600;
  color: var(--vp-c-text-1);
}
.home-footer div {
  display: grid;
  align-content: start;
  gap: 8px;
}
.home-footer .credits {
  display: flex;
  justify-content: space-between;
  grid-column: 1/-1;
}
@media (max-width: 1000px) {
  .split {
    --copy-width: 38%;
  }
  .copy p {
    font-size: 15px;
    margin-top: 1em;
  }
  .editor-controls,
  .home-footer {
    grid-template-columns: repeat(2, 1fr);
  }
  .home-footer > a {
    grid-column: 1/-1;
  }
}
@media (max-width: 760px) {
  .landing .intro {
    padding-top: 32px;
  }
  h1 {
    font-size: min(7.1vw, 40px);
  }
  .intro p {
    max-width: 460px;
  }
  .console {
    width: 90%;
    margin-top: 36px;
  }
  .split {
    grid-template-columns: 1fr;
    gap: 28px;
  }
  .reverse .copy {
    grid-area: auto;
  }
  .landing > .usage,
  .landing .editor {
    margin-inline: 12px;
  }
  .landing .editor {
    padding: 0 calc(var(--gutter) - 12px) 28px;
  }
  .editor-controls {
    margin-top: 16px;
    gap: 8px;
  }
  .editor-controls button {
    flex-direction: column;
    gap: 6px;
    padding: 12px 6px;
  }
  .editor-controls button,
  .editor p {
    font-size: 14px;
  }
  .home-footer {
    gap: 26px 14px;
    padding: 28px 20px;
  }
}
@media (max-width: 400px) {
  .home-footer {
    grid-template-columns: 1fr;
  }
}
</style>
