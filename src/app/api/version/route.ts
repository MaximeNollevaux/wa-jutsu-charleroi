import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

/**
 * Ce que le conteneur sert VRAIMENT.
 *
 * ⚠ Cette route n'est pas un confort : c'est la seule preuve qu'une livraison a
 * abouti. Un pipeline vert dit qu'une image a ete construite, pas qu'elle
 * tourne — et ces deux choses ont diverge plusieurs fois. `livrer` (sur fab)
 * l'interroge a la fin de chaque livraison et REFUSE de conclure si elle ne sert
 * pas le commit demande. C'est ce qui rend une livraison verifiable au lieu
 * d'etre declaree.
 *
 * `inconnu` quand l'image a ete construite hors livraison : dire qu'on ne sait
 * pas vaut mieux que rendre une valeur qui ressemble a une reponse.
 */
export async function GET() {
  return NextResponse.json(
    { commit: process.env.COMMIT_SHA || "inconnu" },
    { headers: { "Cache-Control": "no-store, max-age=0" } },
  )
}
