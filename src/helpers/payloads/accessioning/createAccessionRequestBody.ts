import { faker } from '@faker-js/faker';

export default (testRequestId: string) => {
  return {
    testRequestId: testRequestId,
    specimen: {
      arrivedFrozen: true,
      condition: {
        kind: 'Accepted',
        reasons: [],
      },
    },
    package: {
      carrierType: 'UPS',
      trackingNumber: testRequestId,
    },
    notes: faker.lorem.paragraph()
  };
};
