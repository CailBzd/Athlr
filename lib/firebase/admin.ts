import admin from "firebase-admin";
import type { App } from "firebase-admin/app";
import type { Auth } from "firebase-admin/auth";
import type { Firestore } from "firebase-admin/firestore";
import type { Messaging } from "firebase-admin/messaging";
import type { Storage } from "firebase-admin/storage";

const PROJECT_ID = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "athlr-284e2";
const SA_EMAIL = `firebase-adminsdk-fbsvc@${PROJECT_ID}.iam.gserviceaccount.com`;

let _app: App | undefined;

export function getAdminApp(): App {
  if (_app) return _app;
  if (admin.apps.length > 0) { _app = admin.apps[0]!; return _app; }

  // ── Option A : clé JSON base64 (fallback si jamais disponible) ──────────────
  if (process.env.FIREBASE_SERVICE_ACCOUNT_BASE64) {
    const sa = JSON.parse(
      Buffer.from(process.env.FIREBASE_SERVICE_ACCOUNT_BASE64, "base64").toString()
    );
    _app = admin.initializeApp({ credential: admin.credential.cert(sa), projectId: PROJECT_ID });
    return _app;
  }

  // ── Option B : Workload Identity Federation (Vercel production) ─────────────
  // VERCEL_OIDC_TOKEN est injecté automatiquement par Vercel si l'option OIDC est activée
  if (process.env.VERCEL_OIDC_TOKEN && process.env.GCP_WIF_CREDENTIALS_BASE64) {
    const wifConfig = JSON.parse(
      Buffer.from(process.env.GCP_WIF_CREDENTIALS_BASE64, "base64").toString()
    );

    // Écrit le token OIDC dans /tmp pour que le client WIF puisse le lire
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const fs = require("fs") as typeof import("fs");
    fs.writeFileSync("/tmp/vercel_oidc_token.txt", process.env.VERCEL_OIDC_TOKEN);
    wifConfig.credential_source = { format: { type: "text" }, file: "/tmp/vercel_oidc_token.txt" };

    // google-auth-library est inclus dans firebase-admin
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { ExternalAccountClient } = require("google-auth-library") as typeof import("google-auth-library");
    const client = ExternalAccountClient.fromJSON(wifConfig);

    _app = admin.initializeApp({
      credential: {
        getAccessToken: async () => {
          const t = await client!.getAccessToken();
          return { access_token: t.token!, expires_in: 3600 };
        },
      },
      projectId: PROJECT_ID,
    });
    return _app;
  }

  // ── Option C : Application Default Credentials ──────────────────────────────
  // Dev local  → gcloud auth application-default login
  // Cloud Run / GCE → metadata server automatique
  _app = admin.initializeApp({
    credential: admin.credential.applicationDefault(),
    projectId: PROJECT_ID,
  });
  return _app;
}

export const adminAuth = {
  verifyIdToken: (...a: Parameters<Auth["verifyIdToken"]>) => admin.auth(getAdminApp()).verifyIdToken(...a),
  createUser:    (...a: Parameters<Auth["createUser"]>)    => admin.auth(getAdminApp()).createUser(...a),
  getUser:       (...a: Parameters<Auth["getUser"]>)       => admin.auth(getAdminApp()).getUser(...a),
  deleteUser:    (...a: Parameters<Auth["deleteUser"]>)    => admin.auth(getAdminApp()).deleteUser(...a),
};

export const adminFirestore = {
  doc:            (...a: Parameters<Firestore["doc"]>)            => admin.firestore(getAdminApp()).doc(...a),
  collection:     (...a: Parameters<Firestore["collection"]>)     => admin.firestore(getAdminApp()).collection(...a),
  batch:          ()                                              => admin.firestore(getAdminApp()).batch(),
  runTransaction: (...a: Parameters<Firestore["runTransaction"]>) => admin.firestore(getAdminApp()).runTransaction(...a),
};

export const adminMessaging = {
  send:           (...a: Parameters<Messaging["send"]>)                         => admin.messaging(getAdminApp()).send(...a),
  sendMulticast:  (...a: Parameters<Messaging["sendEachForMulticast"]>)         => admin.messaging(getAdminApp()).sendEachForMulticast(...a),
};

export const adminStorage = {
  bucket: (name?: string) => admin.storage(getAdminApp()).bucket(name),
};

export default admin;
