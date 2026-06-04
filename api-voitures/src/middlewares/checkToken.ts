import "dotenv/config";
import { NextFunction, Request, Response } from "express";

export async function basicAuth(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    res.setHeader("WWW-Authenticate", 'Basic realm="example"');
    return res.sendStatus(401);
  }

  const base64Credentials = authHeader.split(" ")[1];
  const credentials = Buffer.from(base64Credentials, "base64").toString(
    "ascii",
  );
  const [username, password] = credentials.split(":");

  if (username === "user" && password === "pass") {
    next();
  } else {
    res.setHeader("WWW-Authenticate", 'Basic realm="example"');
    res.sendStatus(401);
  }
}
