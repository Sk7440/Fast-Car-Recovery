import { findArea, findService, type AreaRef, type ServiceRef } from './catalog';
import type { WhatsAppContext } from './contact';

export interface RouteContext {
  service?: ServiceRef;
  area?: AreaRef;
}

/** Work out which service or area a path belongs to, for contextual CTAs. */
export function routeContext(pathname: string | null): RouteContext {
  const [section, slug] = (pathname ?? '/').split('/').filter(Boolean);
  if (!slug) return {};
  if (section === 'services') return { service: findService(slug) };
  if (section === 'locations') return { area: findArea(slug) };
  return {};
}

export function whatsappContextForPath(pathname: string | null): WhatsAppContext {
  const { service, area } = routeContext(pathname);
  return { service: service?.waPhrase, area: area?.name };
}
