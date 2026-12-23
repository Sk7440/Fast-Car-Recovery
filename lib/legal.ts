import { site, type Claim } from './site';

/**
 * Plain-language legal templates. The legal review is tracked as a claim:
 * the launch guard reports it until the client's adviser signs off, but the
 * note is internal and never rendered on the page.
 */

export interface LegalSection {
  heading: string;
  paragraphs: readonly string[];
}

export interface LegalDoc {
  legalReview: Claim<boolean>;
  updatedAt: string;
  sections: readonly LegalSection[];
}

export const PRIVACY: LegalDoc = {
  legalReview: {
    value: true,
    confirmed: false,
    ask: 'Privacy notice reviewed against UAE data protection law by the client’s adviser?',
  },
  updatedAt: '2026-12-23',
  sections: [
    {
      heading: 'Who we are',
      paragraphs: [
        `${site.name} provides vehicle recovery and roadside assistance in Dubai. You can reach us on ${site.phone.display} or ${site.email}.`,
      ],
    },
    {
      heading: 'What you share with us',
      paragraphs: [
        'When you call or message us on WhatsApp, you share what you choose to tell us: usually your name, phone number, vehicle details, location and where the car should go.',
        'The Dispatch Helper and the contact form on this website do not send anything to us. They only write a WhatsApp message on your device, which you can edit or delete before sending.',
        'If you press “Share my location”, your phone gives the location to this page so it can be added to the message. It is not stored or sent anywhere else.',
      ],
    },
    {
      heading: 'Why we use it',
      paragraphs: [
        'To send a truck, agree the job with you, deliver the vehicle and handle any invoice or follow-up. We do not sell your details.',
      ],
    },
    {
      heading: 'Website analytics',
      paragraphs: [
        'We use Google Analytics to see how many people visit, which pages they open and which buttons they use (for example “call” or “WhatsApp” and where on the page). Google Analytics sets its own cookies to do this. We never send message text, phone numbers or the location you share to analytics.',
      ],
    },
    {
      heading: 'Maps',
      paragraphs: [
        'The map on the Contact page only loads from Google when you press “Load map”. Google may then set its own cookies under its own privacy policy.',
      ],
    },
    {
      heading: 'How long we keep it and your choices',
      paragraphs: [
        'We keep job records for as long as we need them for the job, invoices and legal obligations. You can ask us what we hold about you, or ask us to correct or delete it, using the contact details above.',
      ],
    },
  ],
};

export const TERMS: LegalDoc = {
  legalReview: {
    value: true,
    confirmed: false,
    ask: 'Terms of service reviewed by the client’s legal adviser?',
  },
  updatedAt: '2026-11-30',
  sections: [
    {
      heading: 'The job',
      paragraphs: [
        `${site.name} recovers, tows or helps with your vehicle at the location you give us and takes it to the destination you choose in Dubai.`,
      ],
    },
    {
      heading: 'Price',
      paragraphs: [
        'The price depends on distance, the vehicle, access and the type of job. Dispatch tells you the price for your job when you contact us. If something on site changes the job, we tell you before continuing.',
      ],
    },
    {
      heading: 'Your vehicle',
      paragraphs: [
        'Tell us about any damage, modifications, low clearance or faults that could affect loading. Remove valuables before the vehicle is loaded.',
        'You must have the right to move the vehicle, and we may ask for proof of ownership or authorisation.',
      ],
    },
    {
      heading: 'Safety and refusal',
      paragraphs: [
        'We can decline or stop a job if it is unsafe, if police have not cleared a scene, or if a vehicle cannot be loaded without risk of damage. We tell you why.',
      ],
    },
    {
      heading: 'Payment and cancellation',
      paragraphs: [
        'Payment is due when the job is complete unless agreed otherwise. If you cancel after a truck has been sent, a cancellation charge may apply; dispatch will tell you before you cancel.',
      ],
    },
    {
      heading: 'Liability',
      paragraphs: [
        'We take reasonable care of your vehicle while it is in our charge. Our liability, and any insurance that covers it, will be set out here once confirmed.',
      ],
    },
    {
      heading: 'Law',
      paragraphs: ['These terms are governed by the laws of the Emirate of Dubai and the federal laws of the UAE.'],
    },
  ],
};
