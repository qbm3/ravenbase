// Where Log in and Sign up lead. Set NEXT_PUBLIC_APP_URL once the trading app has an address;
// until then both lead to the "Three steps" section.
const APP_URL = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "");

export const signUpHref = APP_URL ? `${APP_URL}/signup` : "/#get-started";
export const logInHref = APP_URL ? `${APP_URL}/login` : "/#get-started";
