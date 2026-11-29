<script setup lang="ts">
import {
  faBolt,
  faChevronRight,
  faDesktop,
  faGlobe,
  faLock,
  faPuzzlePiece,
  faRocket,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import Card from './ui/Card.vue';
import ThemeIcon from './ui/ThemeIcon.vue';

const features = [
  {
    icon: faLock,
    title: 'Security',
    details:
      'Every game server runs in its own sandbox, and is never able to escape to the host machine. The panel supports best security practices, like passkeys, rate limiting and detailed access control.',
    link: {
      href: '/docs/about/security',
      label: 'Learn more about security',
    },
  },
  {
    icon: faBolt,
    title: 'Performance',
    details:
      'Calagopus provides high-performance game server management with low-level control and minimal overhead. Its panel API achieves up to 583x the throughput of alternatives. We keep binaries small through optimized compilation and use caching and other performance optimizations to reduce overhead and improve responsiveness.',
    link: {
      href: '/docs/about/benchmarks',
      label: 'See the benchmarks',
    },
  },
  {
    icon: faPuzzlePiece,
    title: 'Modularity',
    details:
      'The extension API uses Rust traits to let extensions add backend logic, custom routes, CLI commands, and database migrations. They are not limited to fixed slots: they can intercept or replace built-in UI elements and add fields to admin forms. They even install from the admin area with a live build log.',
    link: {
      href: '/docs/panel/extensions/',
      label: 'Explore the Extension API',
    },
  },
  {
    icon: faGlobe,
    title: 'Open Source',
    details:
      'Calagopus is open source and available on GitHub, allowing the community to contribute to its development and improvement. We welcome contributions from developers of all skill levels and encourage collaboration to make Calagopus the best game server management solution available.',
    link: {
      href: '/docs/about/licenses',
      label: 'View the licenses',
    },
  },
  {
    icon: faDesktop,
    title: 'User-Friendly Interface',
    details:
      'A first-run wizard takes you from install to a running server. Day to day you get collaborative file editing, a disk usage treemap, file history with one-click restore, and 14+ languages with right-to-left support. Expert options stay hidden until you turn on Advanced Mode.',
    link: {
      href: '/docs/about/features',
      label: 'Browse the feature reference',
    },
  },
  {
    icon: faRocket,
    title: 'Easy Deployment',
    details:
      'Install with Docker, from the APT, RPM, APK or AUR packages, or as a single binary. The All-in-One Docker image runs the panel and Wings together, and TrueNAS, Unraid, umbrelOS, Runtipi and Hostinger have their own guides.',
    link: {
      href: '/docs/panel/installation/docker',
      label: 'Read the Docker install guide',
    },
  },
];
</script>

<template>
  <section class="custom-features-wrapper" aria-labelledby="features-heading">
    <h2 id="features-heading" class="section-heading">Why Calagopus?</h2>
    <div class="custom-features-grid">
      <Card
        v-for="feature in features"
        :key="feature.title"
        :href="feature.link.href"
        class="feature-card"
        padding="lg"
      >
        <ThemeIcon size="xl" variant="light" class="feature-icon" aria-hidden="true">
          <FontAwesomeIcon :icon="feature.icon" class="fa-icon" />
        </ThemeIcon>
        <h3 class="title">{{ feature.title }}</h3>
        <p class="details">{{ feature.details }}</p>
        <span class="link">
          {{ feature.link.label }}
          <FontAwesomeIcon :icon="faChevronRight" class="arrow" aria-hidden="true" />
        </span>
      </Card>
    </div>
  </section>
</template>

<style scoped>
.custom-features-wrapper {
  padding: 0 24px;
}

.section-heading {
  margin: 0 auto 32px;
  max-width: 1152px;
  font-size: 28px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  text-align: center;
  border: none;
  padding: 0;
}

.custom-features-grid {
  display: grid;
  gap: 24px;
  margin: 0 auto;
  max-width: 1152px;
}

@media (min-width: 640px) {
  .custom-features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 960px) {
  .custom-features-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.feature-card {
  height: 100%;
}

.feature-icon {
  margin-bottom: var(--mantine-spacing-md);
}

.fa-icon {
  font-size: 20px;
  transition: transform 0.25s ease;
}

.feature-card:hover .fa-icon {
  transform: scale(1.1);
}

.title {
  margin: 0;
  line-height: var(--mantine-h5-line-height);
  font-size: var(--mantine-h5-font-size);
  font-weight: 600;
  color: var(--vp-c-text-1);
  border: none;
  padding: 0;
}

.details {
  margin: 0;
  padding-top: var(--mantine-spacing-xs);
  line-height: var(--mantine-line-height-sm);
  font-size: var(--mantine-font-size-sm);
  color: var(--vp-c-text-2);
  flex-grow: 1;
}

.link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 12px;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.feature-card:hover .link,
.feature-card:focus-visible .link {
  color: var(--vp-c-brand-2);
}

.arrow {
  font-size: 10px;
  transition: transform 190ms ease;
}

.feature-card:hover .arrow,
.feature-card:focus-visible .arrow {
  transform: translateX(3px);
}

@media (prefers-reduced-motion: reduce) {
  .feature-card:hover .fa-icon,
  .feature-card:hover .arrow,
  .feature-card:focus-visible .arrow {
    transform: none;
  }
}
</style>
