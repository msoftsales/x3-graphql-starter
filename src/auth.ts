import { sign } from "jsonwebtoken";

interface JwtTokenInfo {
  iss: string;
  sub?: string;
  aud?: string;
  iat: number;
  exp: number;
  [key: string]: any;
}

export interface ConnectedAppOptions {
  clientId: string;
  secret: string;
  url: string;
  user: string;
  lifetime: number;
  password?: string;
  audience?: string;
}

export function getAuthToken(options: ConnectedAppOptions): string {
  const { clientId, secret, user, lifetime, password, audience } = options;

  const nowInSeconds = Math.floor(Date.now() / 1000) - 30;
  const expInSeconds = nowInSeconds + (lifetime || 300);

  const tokenPayload: JwtTokenInfo = {
    iss: clientId,
    aud: audience || "",
    iat: nowInSeconds,
    exp: expInSeconds,
  };

  if (user) tokenPayload.sub = user;

  if (password) {
    tokenPayload.pwd = password;
  }

  return sign(tokenPayload, secret, { algorithm: "HS256" });
}
