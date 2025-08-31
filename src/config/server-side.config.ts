import "server-only";
type ServerSideConfig = {
  NODE_ENV: string;
  ENCRYPTION_ALGORITHM: string;
  MAIL: {
    MAIL_HOST: string;
    MAIL_USERNAME: string;
    MAIL_PASSWORD: string;
    MAIL_SECURE: string;
    MAIL_PORT: string;
    MAIL_FROM_ADDRESS: string;
  };
};

const serverSideConfig: ServerSideConfig = Object.freeze({
  NODE_ENV: process.env.NODE_ENV,
  ENCRYPTION_ALGORITHM: process.env.ENCRYPTION_ALGORITHM ?? "aes-256-cbc",
  MAIL: {
    MAIL_HOST: process.env.MAIL_HOST,
    MAIL_USERNAME: process.env.MAIL_USERNAME,
    MAIL_PASSWORD: process.env.MAIL_PASSWORD,
    MAIL_SECURE: process.env.MAIL_SECURE,
    MAIL_PORT: process.env.MAIL_PORT,
    MAIL_FROM_ADDRESS: process.env.MAIL_FROM_ADDRESS,
  },
}) as ServerSideConfig;

export default serverSideConfig;
