import { AREA_ITEMS, ALSO_COVERED } from '@/lib/areas';
import { alwaysOpen, coverageNotes, hoursLabel } from '@/lib/claims';
import { GUIDES } from '@/lib/guides';
import { absoluteUrl } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

/** Plain-text summary for AI assistants, generated from the same config and data as the site. */
export function GET(): Response {
  const notes = coverageNotes();
  const lines = [
    `# ${site.name}`,
    '',
    `> Car towing, recovery and roadside assistance across all of Dubai, UAE.${alwaysOpen() ? ' Dispatch is open 24/7.' : ''}`,
    '',
    '## Contact',
    `- Website: ${absoluteUrl('/')}`,
    `- Phone: ${site.phone.e164} (${site.phone.display})`,
    `- WhatsApp: https://wa.me/${site.phone.whatsappDigits}`,
    `- Email: ${site.email} (not for emergencies)`,
    '- Service-area business: we travel to the vehicle; there is no walk-in address.',
    `- Payment: ${site.company.paymentMethods.value.join(' or ')}, before or after the job.`,
    `- Hours: ${hoursLabel()}`,
    '',
    '## Coverage',
    `- ${site.coverage.summary}: the whole of Dubai, not only the priority areas listed below.`,
    ...notes.map((note) => `- ${note}`),
    `- Also covered (examples): ${ALSO_COVERED.join(', ')}.`,
    '',
    '## Services',
    ...SERVICE_ITEMS.map((s) => `- [${s.name}](${absoluteUrl(`/services/${s.slug}`)}): ${s.summary}`),
    '',
    '## Priority areas',
    `- [All Dubai areas](${absoluteUrl('/locations/dubai')})`,
    ...AREA_ITEMS.map((a) => `- [${a.name}](${absoluteUrl(`/locations/${a.slug}`)})`),
    '',
    '## Driver guides',
    ...GUIDES.map((g) => `- [${g.title}](${absoluteUrl(`/blog/${g.slug}`)}): ${g.excerpt}`),
    '',
    '## Not offered',
    '- No published flat rates or prices; dispatch quotes each job.',
    '- No guaranteed arrival times; we send the nearest available truck.',
    '- No roadside tyre repairs; we fit your spare or take the car to a tyre shop.',
    '- Mechanical repairs and servicing are carried out by a garage or workshop, not at the roadside.',
    '- No emergency medical, police or fire response: call 999 (police), 998 (ambulance) or 997 (fire).',
    '- No service outside Dubai unless dispatch confirms it on the call.',
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
