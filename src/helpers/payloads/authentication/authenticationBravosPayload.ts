import * as CONFIGS from '@/config';

export default () => {
  return {
    grant_type: 'password',
    username: CONFIGS.INTEGRATION_USER_EMAIL,
    password: CONFIGS.INTEGRATION_USER_PW,
    scope: 'offline_access openid name email',
    client_id: CONFIGS.BRAAVOS_CLIENT_ID,
    client_secret: CONFIGS.BRAAVOS_CLIENT_SECRET,
    connection: 'Username-Password-Authentication',
    audience: 'https://braavos.kariusdx.com',
  };
};
