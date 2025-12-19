import { APIRequestContext } from '@playwright/test';
import { AUTHENTICATION_BASE_URL } from '@/config';

const authenticationHelpers = async (
  request: APIRequestContext,
  body: Record<string, any>,
) => {
  const headers = {
    'Content-Type': 'application/json',
  };
  return await request.post(`${AUTHENTICATION_BASE_URL}/token`, {
    headers,
    data: body,
  });
};

export { authenticationHelpers };
