import { Metadata } from 'next';

// The contact page is a client component and can't export metadata, so it lives here.
// Without this, /contact inherited the root layout's canonical (the homepage URL).
export const metadata: Metadata = {
  title: 'Contact Us & Rate Our Free Image Tools',
  description:
    'Contact the ImageResizeNow team with questions, feedback or feature requests, or rate our free image resizer, compressor and PDF tools.',
  alternates: {
    canonical: 'https://imageresizenow.com/contact',
  },
  openGraph: {
    title: 'Contact ImageResizeNow',
    url: 'https://imageresizenow.com/contact',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
