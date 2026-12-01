const MAX_LOCATION_CODE_POINTS = 100;
const CONTROL_CHARACTERS = /\p{Cc}/u;
const ALLOWED_LOCATION = /^[\p{L} .'-]+$/u;

export function normalizeTown(town) {
  return town.normalize('NFC').toLowerCase();
}

export function searchOffices(offices, town) {
  const searchTown = normalizeTown(town.trim());

  return offices
    .filter((office) => normalizeTown(office.town) === searchTown)
    .slice()
    .sort((left, right) => {
      const byName = left.name.localeCompare(right.name, 'en-GB', {
        sensitivity: 'base',
      });

      return byName || left.slug.localeCompare(right.slug, 'en-GB');
    });
}

export function validateTownQuery(value) {
  const isString = typeof value === 'string';
  const submittedValue = isString ? value : '';
  const submittedLength = Array.from(submittedValue).length;
  const containsControls = CONTROL_CHARACTERS.test(submittedValue);
  const retainedValue =
    isString && submittedLength <= MAX_LOCATION_CODE_POINTS && !containsControls
      ? submittedValue
      : '';

  if (!isString) {
    return {
      valid: false,
      value: '',
      retainedValue,
      message: 'Enter one town or city name.',
    };
  }

  const trimmedValue = submittedValue.trim().normalize('NFC');
  const codePointLength = Array.from(trimmedValue).length;

  if (codePointLength === 0) {
    return {
      valid: false,
      value: '',
      retainedValue,
      message: 'Enter a town or city.',
    };
  }

  if (codePointLength > MAX_LOCATION_CODE_POINTS) {
    return {
      valid: false,
      value: '',
      retainedValue,
      message: 'Enter a town or city using no more than 100 characters.',
    };
  }

  if (containsControls || !ALLOWED_LOCATION.test(trimmedValue)) {
    return {
      valid: false,
      value: '',
      retainedValue,
      message:
        'Enter a town or city using letters, spaces, apostrophes, hyphens or full stops.',
    };
  }

  return {
    valid: true,
    value: trimmedValue,
    retainedValue: trimmedValue,
    message: '',
  };
}
