// Bench de l'overhead de chiffrement (Perf #3).
//
// Mesure le débit d'encrypt()/decrypt() (AES-256-GCM, lib/crypto) sur des
// tailles de valeur réalistes pour un secret (token court, .env moyen, blob).
// Sert de garde-fou : si une régression alourdit le chiffrement (ex. dérivation
// de clé par appel), le débit chute visiblement.
//
// Lancement : npx vitest bench --run perf/crypto.bench.ts
// (ENCRYPTION_KEY est posé par tests/setup.ts, comme pour les tests unitaires.)
//
// ⚠️ Vitest 5 : `bench` n'est plus un export de `vitest` mais un outil du
// CONTEXTE de test (`test(…, async ({ bench }) => …)`), et `bench.compare`
// mesure et rapporte les variantes côte à côte à la fin du test.

import { describe, test } from "vitest";
import { encrypt, decrypt } from "@/lib/crypto";

const SIZES: Record<string, string> = {
  "token court (40o)": "sk-prod-".padEnd(40, "x"),
  ".env moyen (1Ko)": "KEY=value\n".repeat(100).slice(0, 1024),
  "blob (16Ko)": "X".repeat(16 * 1024),
};

describe("encrypt", () => {
  test("par taille", async ({ bench }) => {
    await bench.compare(
      ...Object.entries(SIZES).map(([label, plain]) => bench(label, () => {
        encrypt(plain);
      })),
    );
  });
});

describe("decrypt", () => {
  test("par taille", async ({ bench }) => {
    await bench.compare(
      ...Object.entries(SIZES).map(([label, plain]) => {
        const payload = encrypt(plain);
        return bench(label, () => {
          decrypt(payload);
        });
      }),
    );
  });
});

describe("round-trip encrypt+decrypt", () => {
  test("par taille", async ({ bench }) => {
    await bench.compare(
      ...Object.entries(SIZES).map(([label, plain]) => bench(label, () => {
        decrypt(encrypt(plain));
      })),
    );
  });
});
