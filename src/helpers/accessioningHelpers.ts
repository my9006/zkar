import * as fs from 'fs';
import * as path from 'path';
import { KARIUS_BASE_URI } from '@/config';
import { APIRequestContext } from '@playwright/test';

const createAccession = async (
  request: APIRequestContext,
  token: string,
  body: Record<string, any>,
) => {
  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
  return await request.post(`${KARIUS_BASE_URI}/accession`, {
    headers,
    data: body,
  });
};

const addAccessionImage = async (
  request: APIRequestContext,
  token: string,
  testRequestId: string,
  fileName: string,
) => {
  const file = path.resolve(process.cwd(), `resources/${fileName}`);
  const headers = {
    Authorization: `Bearer ${token}`
  };
  return await request.post(
    `${KARIUS_BASE_URI}/accession/${testRequestId}/images`,
    {
      headers,
      multipart: {
        files: {
          name: 'sample.jpg',
          mimeType: 'image/jpeg',
          buffer: fs.readFileSync(file),
        },
      },
    },
  );
};

export { createAccession, addAccessionImage };
