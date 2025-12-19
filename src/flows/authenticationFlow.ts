import { authenticationHelpers } from '@/helpers/authenticationHelpers';
import { APIRequestContext, expect } from '@playwright/test';
import body from '@/helpers/payloads/authentication/authenticationBravosPayload';

let BRAAVOS_TOKEN:Record<string, string>;

const getToken = async (request: APIRequestContext) => {
  if(BRAAVOS_TOKEN===undefined||Object.keys(BRAAVOS_TOKEN).length===0){
    const authenticationRequestBody = body();
    const response = await authenticationHelpers(request, authenticationRequestBody);
    expect(response.status()).toBe(200);
    const { access_token, refresh_token, id_token } = await response.json();
    BRAAVOS_TOKEN = { access_token, refresh_token, id_token };
  }
  return BRAAVOS_TOKEN;
};

export { getToken };
