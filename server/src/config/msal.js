const { ConfidentialClientApplication } = require('@azure/msal-node');

const env = require('./env');

const msalClient = new ConfidentialClientApplication({
  auth: {
    clientId: env.MICROSOFT_CLIENT_ID,
    clientSecret: env.MICROSOFT_CLIENT_SECRET,
    authority: `https://login.microsoftonline.com/${env.MICROSOFT_TENANT_ID}`,
  },
});

module.exports = msalClient;
