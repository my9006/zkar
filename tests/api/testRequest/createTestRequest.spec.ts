import { test, expect } from '@playwright/test';
import * as STATUS from '@/utils/httpStatusCodes';
import { getToken } from '@/flows/authenticationFlow';
import body from '@/helpers/payloads/test-request/createTestRequestBody';
import { testRequestHelpers } from '@/helpers/testRequestHelpers';

test('Create Test Request', async ({ request }) => {
  const createTestRequestBody = body();

  const { access_token } = await getToken(request);
  const createTestRequest = await testRequestHelpers(
    request,
    access_token,
    createTestRequestBody,
  );
  const responseBody = await createTestRequest.json();
  expect(createTestRequest.status(), responseBody).toBe(STATUS.SC_CREATED);
  expect(responseBody.testRequestId, 'Test Request ID mismatch').toBe(
    createTestRequestBody.testRequestId,
  );
  expect(responseBody.orgId, 'ORGANIZATION ID mismatch').toBe(
    createTestRequestBody.institution.id,
  );
  expect(responseBody.content.notes, 'NOTES are mismatching').toBe(
    createTestRequestBody.notes,
  );
  expect(responseBody.content.patient, 'Patient data is mismatching').toEqual(
    createTestRequestBody.patient,
  );
});
