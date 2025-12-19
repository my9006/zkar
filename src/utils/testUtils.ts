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

function pickRandomValue<T extends Record<string, any>>(record: T): T[keyof T] {
  const values = Object.values(record);
  return values[Math.floor(Math.random() * values.length)];
}


export { GUID, GET_RANDOM_DATE, GET_RANDOM_DATE_TIME, pickRandomValue };
