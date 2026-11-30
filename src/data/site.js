// Global site data from the original header/footer (verbatim).
export const BOOKING_URL = 'https://lamp.bookmysites.com/reservations/checkout-availability';

export const contact = {
  phone: '360-777-3949',
  phoneHref: 'tel:+13607773949',
  email: 'david@thelampcamp.com',
  address: '15301 Pacific Way. Long Beach, Washington, 98631',
  mapsQuery: '15301 Pacific Way, Long Beach, Washington, 98631',
};

export const social = [
  { label: 'Facebook', href: 'https://www.facebook.com/thelampcamp/' },
  { label: 'Instagram', href: 'https://www.instagram.com/thelampcamp/?hl=en' },
];

// Original menu: Home / The Campground / And Beyond / About Us.
export const nav = [
  { label: 'Home', to: '/' },
  {
    label: 'The Campground',
    children: [
      { label: 'Guide to The Lamp Camp', to: '/guide-to-the-lamp-camp/' },
      { label: 'Amenities', to: '/amenities/' },
      { label: 'Site Map', to: '/site-map/' },
    ],
  },
  {
    label: 'And Beyond',
    children: [
      { label: 'Visit Long Beach', to: '/visit-long-beach/' },
      { label: 'Partners', to: '/partners/' },
    ],
  },
  {
    label: 'About Us',
    children: [
      { label: 'Contact Us', to: '/contact-us/' },
      { label: 'Our Tribe', to: '/our-tribe/' },
      { label: 'Host Opportunities', to: '/host-opportunities/' },
    ],
  },
];

export const footer = {
  name: 'The Lamp Camp',
  cta: 'The Lamp Camp is Open. Book Your Trip Now!',
  ctaButton: 'Book Your Trip Now!',
  newsletter: 'Subscribe To Our Weekly Newsletter',
  newsletterPlaceholder: 'Email Address',
  newsletterButton: 'subscribe',
  findUs: 'Find Us Here',
  credit: '© WEBSITE DESIGN SEPI MARKETING',
};

export const LOGO = '2023/01/white-logo-1.png';
export const LOGO_NAVY = '2023/01/cropped-cropped-TheLampCamp-NAVY-1-4-150x150-1.png';
