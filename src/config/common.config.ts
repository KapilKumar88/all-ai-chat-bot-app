type CommonConfig = {
  APP_NAME: string;
  DEFAULT_TIME_ZONE: string;
  DEFAULT_LANGUAGE: string;
  DEFAULT_DATE_TIME_FORMAT: string;
};

const commonConfig: CommonConfig = Object.freeze({
  APP_NAME: process.env.NEXT_PUBLIC_APP_NAME ?? "DocuAi",
  DEFAULT_TIME_ZONE: "Asia/Kolkata",
  DEFAULT_LANGUAGE: "en",
  DEFAULT_DATE_TIME_FORMAT: "YYYY-MM-DD HH:mm:ss",
}) as CommonConfig;

export default commonConfig;
