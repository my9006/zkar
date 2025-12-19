import { APIRequestContext, expect } from '@playwright/test';
import { createTestRequestFlow } from '@/flows/testRequestsFlow';
import { getToken } from '@/flows/authenticationFlow';
import createAccessionRequestBody from '@/helpers/payloads/accessioning/createAccessionRequestBody';
import { createAccession } from '@/helpers/accessioningHelpers';
import * as STATUS from '@/utils/httpStatusCodes';

const acceptSampleFlow = async (
  request: APIRequestContext,
  testRequestId: string,
) => {
  const { access_token } = await getToken(request);
  const requestBody = createAccessionRequestBody(testRequestId);
  const createAccessionRequest = await createAccession(
    request,
    access_token,
    requestBody,
  );
  const responseBody = await createAccessionRequest.json();
  const errorMessage = `Failed to accept sample
  Request Body: 
  ${JSON.stringify(requestBody)}
  Response body:
  ${JSON.stringify(responseBody)}
  `;
  expect(createAccessionRequest.status(), errorMessage).toBe(STATUS.SC_CREATED);
  return responseBody;
};

export { acceptSampleFlow };
