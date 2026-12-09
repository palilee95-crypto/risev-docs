import { createI18nMiddleware } from 'fumadocs-core/i18n/middleware';
import { i18n } from '@/lib/i18n';

export default createI18nMiddleware(i18n);

export const config = {
  // Matcher ignoring `/_next/`, `/api/`, `/pdfs/`, `/guides/`, static assets, OpenAPI specs, images, PDFs, etc.
  matcher: ['/((?!api|_next/static|_next/image|pdfs/|guides/|favicon.ico|openapi-v1\\.json|.*\\.(?:svg|png|jpg|jpeg|gif|webp|pdf|css|js)$).*)'],
};

