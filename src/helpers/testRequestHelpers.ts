import { APIRequestContext } from '@playwright/test';
import { KARIUS_BASE_URI } from '@/config';

const testRequestHelpers = async (
  request: APIRequestContext,
  token: string,
  body: Record<string, any>,
) => {
  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
  return await request.post(`${KARIUS_BASE_URI}/test-requests`, {
    headers,
    data: body,
  });
};

export { testRequestHelpers };
