import body from '@/helpers/payloads/test-request/createTestRequestBody';
import { getToken } from '@/flows/authenticationFlow';
import { testRequestHelpers } from '@/helpers/testRequestHelpers';
import { APIRequestContext, expect } from '@playwright/test';
import * as STATUS from '@/utils/httpStatusCodes';

const createTestRequestFlow = async (request: APIRequestContext) => {
  const createTestRequestBody = body();
  const braavosAccessToken = await getToken(request);
  const createTestRequest = await testRequestHelpers(
    request,
    braavosAccessToken.access_token,
    createTestRequestBody,
  );
  const responseBody = await createTestRequest.json();
  const errorMessage = `Failed to create test request:
   REQUEST BODY
   ${JSON.stringify(createTestRequestBody)}
   RESPONSE BODY
   ${JSON.stringify(responseBody)}
   `;
  expect(createTestRequest.status(), errorMessage).toBe(STATUS.SC_CREATED);
  return responseBody;
};

export { createTestRequestFlow };
