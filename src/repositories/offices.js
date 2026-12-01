import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { validateTownQuery } from '../services/search.js';

const defaultDataPath = fileURLToPath(
  new URL('../../data/offices.json', import.meta.url),
);
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isRealIsoDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export function validateOffices(records) {
  if (!Array.isArray(records) || records.length < 6) {
    throw new Error('Office data must contain at least 6 records.');
  }

  const slugs = new Set();
  const names = new Set();
  const towns = new Set();

  for (const [index, office] of records.entries()) {
    const recordNumber = index + 1;
    if (!office || typeof office !== 'object' || Array.isArray(office)) {
      throw new Error(`Office record ${recordNumber} must be an object.`);
    }

    if (typeof office.slug !== 'string' || !SLUG_PATTERN.test(office.slug)) {
      throw new Error(`Office record ${recordNumber} has an invalid slug.`);
    }
    if (slugs.has(office.slug)) {
      throw new Error(`Office record ${recordNumber} has a duplicate slug.`);
    }
    slugs.add(office.slug);

    if (typeof office.name !== 'string' || !office.name.trim()) {
      throw new Error(`Office record ${recordNumber} needs a name.`);
    }
    const normalizedName = office.name.trim().toLowerCase();
    if (names.has(normalizedName)) {
      throw new Error(`Office record ${recordNumber} has a duplicate name.`);
    }
    names.add(normalizedName);

    if (typeof office.town !== 'string') {
      throw new Error(`Office record ${recordNumber} needs a town.`);
    }
    const townResult = validateTownQuery(office.town);
    if (!townResult.valid) {
      throw new Error(`Office record ${recordNumber} has an invalid town.`);
    }
    towns.add(townResult.value.toLowerCase());

    if (typeof office.address !== 'string' || !office.address.trim()) {
      throw new Error(`Office record ${recordNumber} needs an invented address.`);
    }

    if (
      !Array.isArray(office.biscuits) ||
      office.biscuits.length === 0 ||
      office.biscuits.some(
        (biscuit) => typeof biscuit !== 'string' || !biscuit.trim(),
      )
    ) {
      throw new Error(
        `Office record ${recordNumber} needs at least one biscuit name.`,
      );
    }

    if (!isRealIsoDate(office.lastChecked)) {
      throw new Error(
        `Office record ${recordNumber} needs a real ISO last-checked date.`,
      );
    }
  }

  if (towns.size < 4) {
    throw new Error('Office data must cover at least 4 distinct towns or cities.');
  }

  return records;
}

export function createOfficesRepository(records) {
  const offices = structuredClone(validateOffices(records));

  return {
    getAll() {
      return offices.slice();
    },
    findBySlug(slug) {
      return offices.find((office) => office.slug === slug);
    },
  };
}

export function loadOfficesRepository(dataPath = defaultDataPath) {
  let records;

  try {
    records = JSON.parse(readFileSync(dataPath, 'utf8'));
  } catch (error) {
    throw new Error(`Unable to load fictional office data from ${dataPath}.`, {
      cause: error,
    });
  }

  return createOfficesRepository(records);
}
