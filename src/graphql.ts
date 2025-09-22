import * as https from "https";

const axios = require("axios").create({
  httpsAgent: new https.Agent({
    rejectUnauthorized: false,
  }),
});

export async function query(
  url: string,
  endpoint: string,
  token: string,
  request: string,
): Promise<any> {
  return await axios.post(
    url,
    { query: request },
    {
      headers: {
        "x-authorization": token,
        "x-xtrem-endpoint": endpoint,
        "Content-Type": "application/json",
      },
    },
  );
}
