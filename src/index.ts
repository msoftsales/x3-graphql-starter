import { getAuthToken } from "./auth";
import { query } from "./graphql";
import fs from "fs";

type ConnectedAppOptions = {
  clientId: string;
  secret: string;
  url: string;
  user: string;
  lifetime: number;
};

const config = JSON.parse(
  fs.readFileSync(require("path").join(__dirname, "..", "config.json"), "utf8"),
);

const [tokenName, endpointArg, request] = process.argv.slice(2);

const usage = () => {
  console.log(
    "\n\u{1F4E2} usage: npm start [token-name] [endpoint] [graphql-request]\n",
  );
  process.exit(1);
};
const error = (msg: string) => console.error(`\u{274C} ${msg}`);

if (!tokenName || !request) {
  error("missing argument");
  usage();
}

const tokenInfo = (config as Record<string, ConnectedAppOptions>)[
  tokenName as string
] as ConnectedAppOptions | undefined;
if (!tokenInfo) {
  error(`bad token name: ${tokenName}, check your config.json file!`);
  usage();
}

const endpoint = endpointArg ?? "SAGEX3_SEED";

(async () => {
  try {
    const token = getAuthToken(tokenInfo!);
    const result = await query(tokenInfo?.url!, endpoint, token, request!);
    console.log(JSON.stringify(result.data, null, 2));
  } catch (e: unknown) {
    if (e instanceof Error) {
      console.log(e);
      error(e.message);
    } else {
      error(String(e));
    }
  }
})();
