import { Metadata } from 'next';
import { PdfPageTemplate } from '@/features/pdf-tools/components/PdfPageTemplate';
import { PDF_PAGES } from '@/features/pdf-tools/data';

const pageData = PDF_PAGES['resize-pdf'];

export const metadata: Metadata = {
  // absolute: skip the "| ImageResizeNow" suffix so the keyword-rich title isn't truncated in Google
  title: { absolute: pageData.title },
  description: pageData.metaDescription,
  keywords: [
    'pdf resizer',
    'resize pdf',
    'resize pdf online',
    'resize pdf online free',
    'pdf resizer free',
    'online pdf resize',
    'resize pdf file size',
    'resize pdf to 100kb',
    'pdf resize online free',
  ],
  alternates: {
    canonical: `https://imageresizenow.com${pageData.route}`,
  },
  openGraph: {
    title: pageData.title,
    description: pageData.metaDescription,
    url: `https://imageresizenow.com${pageData.route}`,
  },
  twitter: {
    card: 'summary_large_image',
    title: pageData.title,
    description: pageData.metaDescription,
  },
};

export default function ResizePdfPage() {
  return (
    <PdfPageTemplate
      pageData={pageData}
      breadcrumbs={[
        { name: 'PDF Tools', href: '/compress-pdf' },
        { name: 'Resize PDF', href: pageData.route },
      ]}
    />
  );
}
