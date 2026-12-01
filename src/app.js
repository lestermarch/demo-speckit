import { randomBytes } from 'node:crypto';
import express from 'express';
import helmet from 'helmet';
import nunjucks from 'nunjucks';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createOfficesRouter } from './routes/offices.js';

const currentDirectory = dirname(fileURLToPath(import.meta.url));
const projectDirectory = join(currentDirectory, '..');
const frontendDirectory = join(
  projectDirectory,
  'node_modules',
  'govuk-frontend',
  'dist',
);

export function createApp({ repository, logger = console } = {}) {
  if (!repository) {
    throw new TypeError('An office repository is required.');
  }

  const app = express();
  app.disable('x-powered-by');
  app.set('views', join(currentDirectory, 'views'));
  app.set('view engine', 'njk');

  nunjucks.configure(
    [join(currentDirectory, 'views'), frontendDirectory],
    {
      autoescape: true,
      express: app,
      noCache: process.env.NODE_ENV !== 'production',
      throwOnUndefined: false,
    },
  );

  app.use((req, res, next) => {
    const nonce = randomBytes(18).toString('base64');
    res.locals.cspNonce = nonce;
    res.setHeader(
      'Content-Security-Policy',
      [
        "default-src 'self'",
        `script-src 'self' 'nonce-${nonce}'`,
        "style-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-ancestors 'none'",
      ].join('; '),
    );
    next();
  });
  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
      referrerPolicy: { policy: 'no-referrer' },
    }),
  );

  app.use(
    '/stylesheets',
    express.static(join(currentDirectory, 'public', 'stylesheets')),
  );
  app.use(
    '/images',
    express.static(join(currentDirectory, 'public', 'images')),
  );
  app.use(
    '/fonts',
    express.static(
      join(
        projectDirectory,
        'node_modules',
        '@fontsource',
        'atkinson-hyperlegible',
        'files',
      ),
    ),
  );
  app.use(
    '/javascripts',
    express.static(join(frontendDirectory, 'govuk'), {
      index: false,
      fallthrough: true,
    }),
  );

  app.use(createOfficesRouter(repository));

  app.use((req, res) => {
    res.status(404).render('errors/404.njk', {
      title: 'Page not found',
    });
  });

  app.use((error, req, res, next) => {
    logger.error('Unhandled server error', {
      errorName: error?.name ?? 'Error',
    });

    if (res.headersSent) {
      return next(error);
    }

    return res.status(500).render('errors/500.njk', {
      title: 'Sorry, there is a problem with the service',
    });
  });

  return app;
}
