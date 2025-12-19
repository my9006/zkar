import { test, expect } from '@playwright/test';
import * as STATUS from '@/utils/httpStatusCodes';
import { getToken } from '@/flows/authenticationFlow';
import { createAccession } from '@/helpers/accessioningHelpers';
import { createTestRequestFlow } from '@/flows/testRequestsFlow';
import createAccessionRequestBody from '@/helpers/payloads/accessioning/createAccessionRequestBody';

test('Accept test request body',{
  tag: ['@smoke', '@v72'],
}, async ({ request }) => {
  const { testRequestId } = await createTestRequestFlow(request);
  const { access_token } = await getToken(request);
  const requestBody = createAccessionRequestBody(testRequestId);
  const createAccessionRequest = await createAccession(
    request,
    access_token,
    requestBody,
  );
  const responseBody = await createAccessionRequest.json();
  expect(createAccessionRequest.status(), responseBody).toBe(STATUS.SC_CREATED);
  expect(requestBody.testRequestId).toBe(responseBody.testRequestId);
  expect(responseBody.sampleName).toBeTruthy();
  expect(responseBody.sampleId).toBeTruthy();
  expect(responseBody.sampleName).toContain(responseBody.sampleId);
});
