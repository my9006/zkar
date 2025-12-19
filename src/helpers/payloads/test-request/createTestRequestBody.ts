import { GUID, GET_RANDOM_DATE, GET_RANDOM_DATE_TIME } from '@/testUtils';
import { faker } from '@faker-js/faker';
import {
  INTEGRATION_TEST_INSTITUTION,
  INTEGRATION_TEST_SPECIMEN_TYPE,
  INTEGRATION_TEST_PRODUCT_TYPE,
} from '@/config';

export default () => {
  return {
    testRequestId: GUID(),
    institution: {
      id: INTEGRATION_TEST_INSTITUTION,
    },
    notes: faker.lorem.paragraph(),
    patient: {
      birthDate: GET_RANDOM_DATE(),
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      middleInitial: faker.string.alpha({ length: 1 }).toUpperCase(),
      gender: faker.person.gender(),
      // TODO ask what is this and how it can be made dynamic
      mrn: 'DC4-BAL-PH-3',
    },
    physician: {
      email: faker.internet.email(),
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      middleInitial: faker.string.alpha({ length: 1 }).toUpperCase(),
    },
    specimen: {
      collectedAt: GET_RANDOM_DATE_TIME(2024),
      collectedAtTimeProvided: true,
      type: INTEGRATION_TEST_SPECIMEN_TYPE,
    },
    specimenInformation: INTEGRATION_TEST_SPECIMEN_TYPE,
    productName: INTEGRATION_TEST_PRODUCT_TYPE,
  };
};
