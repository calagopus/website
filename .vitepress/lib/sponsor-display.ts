import { formatMonth, formatUsd } from './format.ts';

export type SponsorProvider = 'github' | 'opencollective';
export type SponsorStatus = 'monthly' | 'former' | 'one_time';

export interface SponsorProfile {
  login: string;
  name: string | null;
  url: string;
  avatarUrl: string;
}

export interface Sponsor {
  provider: SponsorProvider;
  status: SponsorStatus;
  profile: SponsorProfile | null;
  monthlyCents: number;
  oneTimeCents: number;
  lifetimeCents: number;
  rank: number;
  firstSponsoredAt: string | null;
}

export interface SponsorsData {
  monthlyCents: number;
  lifetimeCents: number;
  sponsors: Sponsor[];
}

// The same login can exist on more than one provider, so a login alone is not unique.
export function sponsorKey(sponsor: Sponsor): string | undefined {
  return sponsor.profile ? `${sponsor.provider}/${sponsor.profile.login}` : undefined;
}

const PROVIDER_LABEL: Record<SponsorProvider, string> = { github: 'GitHub', opencollective: 'Open Collective' };

export function sponsorProviderLabel(sponsor: Sponsor): string {
  return PROVIDER_LABEL[sponsor.provider];
}

export function sponsorDisplayName(sponsor: Sponsor): string {
  return sponsor.profile?.name ?? sponsor.profile?.login ?? 'Anonymous';
}

// GitHub serves the avatar at the requested size instead of the full-resolution original.
export function sizedAvatarUrl(avatarUrl: string, size: number): string {
  try {
    const url = new URL(avatarUrl);
    url.searchParams.set('s', String(size));
    return url.toString();
  } catch {
    return avatarUrl;
  }
}

export function sponsorAvatarUrl(sponsor: Sponsor): string | undefined {
  return sponsor.profile?.avatarUrl ? sizedAvatarUrl(sponsor.profile.avatarUrl, 96) : undefined;
}

// The initial stands in when there is no avatar or GitHub no longer serves it (e.g. deleted accounts).
export function sponsorAvatarFallback(sponsor: Sponsor): string {
  return sponsor.profile ? sponsorDisplayName(sponsor)[0].toUpperCase() : '?';
}

export function sponsorMonthlyMeta(sponsor: Sponsor): string {
  const parts = [`${formatUsd(sponsor.lifetimeCents)} total`];
  if (sponsor.firstSponsoredAt) parts.push(`since ${formatMonth(sponsor.firstSponsoredAt)}`);
  return parts.join(' · ');
}
