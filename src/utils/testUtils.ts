import { faker } from '@faker-js/faker';
import { getToken } from '@/flows/authenticationFlow';
import { APIRequestContext } from '@playwright/test';

const GET_RANDOM_DATE = (min: number = 1920, max: number = 2020): string => {
  return faker.date
    .birthdate({ min: min, max: max, mode: 'year' }) // pick your preferred range
    .toISOString()
    .split('T')[0];
};

const GUID = () => crypto.randomUUID();

const GET_RANDOM_DATE_TIME = (
  min: number = 1920,
  max: number = 2020,
): string => {
  return faker.date
    .birthdate({ min: min, max: max, mode: 'year' }) // pick your preferred range
    .toISOString();
};

const GET_ACCESS_TOKEN = async (request: APIRequestContext) => {
  return await getToken(request).then((result) => result.access_token);
};

export { GUID, GET_RANDOM_DATE, GET_ACCESS_TOKEN, GET_RANDOM_DATE_TIME };
