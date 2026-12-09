import dns from "node:dns";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

let connecting = null;

// Some networks time out on the TXT lookup that "mongodb+srv://" needs
// (error: "queryTxt ETIMEOUT"). In that case resolve the SRV hosts ourselves
// and connect with a plain "mongodb://" URI instead.
async function buildDirectUri(srvUri) {
  const uri = new URL(srvUri);
  const records = await dns.promises.resolveSrv(`_mongodb._tcp.${uri.hostname}`);
  const hosts = records.map((r) => `${r.name}:${r.port}`).join(",");
  const params = new URLSearchParams(uri.search);
  params.set("tls", "true");
  if (!params.has("authSource")) params.set("authSource", "admin");
  const auth = uri.username ? `${uri.username}:${uri.password}@` : "";
  return `mongodb://${auth}${hosts}${uri.pathname}?${params}`;
}

async function connect() {
  const uri = process.env.MONGO_URI;

  try {
    await mongoose.connect(uri);
  } catch (error) {
    const isSrvDnsError =
      uri?.startsWith("mongodb+srv://") &&
      /queryTxt|querySrv|ETIMEOUT|ECONNREFUSED/.test(error.message);

    if (!isSrvDnsError) throw error;

    console.log("SRV lookup failed, connecting with direct hosts:", error.message);
    await mongoose.connect(await buildDirectUri(uri));
  }

  console.log("DB successfully connected");
}

async function main() {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  // Reuse one in-flight connection attempt across concurrent requests.
  if (!connecting) {
    connecting = connect().finally(() => {
      connecting = null;
    });
  }

  return connecting;
}

export default main;
