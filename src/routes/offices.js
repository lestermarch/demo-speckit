import { Router } from 'express';
import { formatDate } from '../services/dates.js';
import { searchOffices, validateTownQuery } from '../services/search.js';

export function createOfficesRouter(repository) {
  const router = Router();

  router.get('/', (req, res) => {
    res.render('index.njk', {
      title: 'Find fictional biscuit offices',
    });
  });

  router.get('/offices', (req, res) => {
    const validation = validateTownQuery(req.query.town);

    if (!validation.valid) {
      return res.status(400).render('search-error.njk', {
        title: 'Error: Enter a town or city',
        searchValue: validation.retainedValue,
        errorMessage: validation.message,
      });
    }

    const offices = searchOffices(repository.getAll(), validation.value).map(
      (office) => ({
        ...office,
        formattedLastChecked: formatDate(office.lastChecked),
      }),
    );

    if (offices.length === 0) {
      return res.render('no-results.njk', {
        title: 'No fictional offices found',
        town: validation.value,
      });
    }

    return res.render('results.njk', {
      title: `Fictional offices in ${validation.value}`,
      town: validation.value,
      offices,
    });
  });

  router.get('/offices/:slug', (req, res, next) => {
    const office = repository.findBySlug(req.params.slug);

    if (!office) {
      return next();
    }

    return res.render('office.njk', {
      title: office.name,
      office: {
        ...office,
        formattedLastChecked: formatDate(office.lastChecked),
      },
    });
  });

  return router;
}
