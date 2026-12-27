const PERSONAL_TENANT_ID = '9188040d-6c67-4c5b-b112-36a304b66dad';

function toOAuthProfile(claims) {
  const isPersonal = claims.tid === PERSONAL_TENANT_ID;

  const isDomainVerified = [true, 1, '1', 'true'].includes(claims.xms_edov);

  return {
    provider: 'microsoft',
    providerId: `${claims.tid}.${claims.oid}`,
    email: claims.email ?? (isPersonal ? claims.preferred_username : undefined),
    emailVerified: isPersonal || isDomainVerified,
    name: claims.name,
  };
}

module.exports = toOAuthProfile;
