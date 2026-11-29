---
description: Enforce per-server disk quotas on Wings nodes with Btrfs subvolumes, ZFS datasets, XFS project quotas, or Fusequota.
---

<script setup>
import { faCubes, faFolderTree, faHardDrive, faLayerGroup } from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../../../.vitepress/components/ui/LinkCards.vue'

const limiters = [
  {
    icon: faLayerGroup,
    title: 'Btrfs Subvolume',
    badge: 'Native',
    badgeColor: 'green',
    text: 'Kernel-enforced limits with Btrfs subvolumes and qgroups. Stable and fast, but needs Btrfs. Existing servers can be converted with the migrate-disk-limiter command.',
    href: '/docs/wings/disk-limiters/btrfs-subvolume',
  },
  {
    icon: faCubes,
    title: 'ZFS Dataset',
    badge: 'Native',
    badgeColor: 'green',
    text: 'Kernel-enforced limits with ZFS datasets and refquota. Stable and fast, but needs ZFS. Existing servers can be converted with the migrate-disk-limiter command.',
    href: '/docs/wings/disk-limiters/zfs-dataset',
  },
  {
    icon: faHardDrive,
    title: 'XFS Project Quota',
    badge: 'Native',
    badgeColor: 'green',
    text: 'Native limits with XFS project quotas. Fast and works with existing servers, but needs XFS with prjquota enabled, and setup and the shared /etc/projects file have some limitations.',
    href: '/docs/wings/disk-limiters/xfs-quota',
  },
  {
    icon: faFolderTree,
    title: 'Fusequota',
    badge: 'Last resort',
    badgeColor: 'orange',
    text: 'A user-space limiter using FUSE and loopback files. Works on any filesystem and applies to existing servers, but has more overhead and is less stable than the native options.',
    href: '/docs/wings/disk-limiters/fusequota',
  },
]
</script>

# Disk Limiters

Without per-server disk quotas, a malicious user can fill the node's disk, disrupting other servers and possibly crashing the host. This has been a well-known attack vector against Pterodactyl-based panels for years.

Calagopus provides several disk limiter options to prevent this. Not all are applicable to every setup.

<LinkCards :items="limiters" :columns="2" />
