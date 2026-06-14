export const statusCodes = {
  OK: 200,
  CREATED: 201,
  ACCEPTED: 202,

  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,

  INTERNAL_SERVER_ERROR: 500,
};

export const responseMessages = {
  fieldIsRequired: (field: string) => `${field} is required`,
  fieldIsInvalid: (field: string) => `${field} is invalid`,
  fieldNotFound: (field: string) => `${field} not found`,
  fieldDataTypeInvalid: (field1: string, field2: string) =>
    `${field1} datatype invalid it should be ${field2}`,
  fieldIsEmpty: (field: string) => `${field} is empty`,
  fieldIsMissing: (field: string) => `${field} is missing`,
};
