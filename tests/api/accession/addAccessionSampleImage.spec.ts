import { expect, test } from '@playwright/test';
import { getToken } from '@/flows/authenticationFlow';
import { addAccessionImage } from '@/helpers/accessioningHelpers';
import { createTestRequestFlow } from '@/flows/testRequestsFlow';
import * as STATUS from '@/utils/httpStatusCodes';

test('Add image to accession', async ({ request }) => {
  const { access_token } = await getToken(request);
  const { testRequestId } = await createTestRequestFlow(request);
  const response = await addAccessionImage(
    request,
    access_token,
    testRequestId,
    'sample.jpg',
  );
  const responseBody = await response.json();
  expect(response.status()).toBe(STATUS.SC_CREATED);
  expect(responseBody.testRequestId).toBe(testRequestId);
});
