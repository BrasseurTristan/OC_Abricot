# p10_frontend

Frontend du SaaS de gestion de tâches boosté à l'IA.

**Stack :** Next.js 16 (App Router) · React 19 · TypeScript · CSS Modules

## Démarrer

Le backend `p10_backend` doit tourner sur `http://localhost:8000`.

```bash
npm install
cp .env.example .env.local
npm run dev
```

L'application est disponible sur [http://localhost:3000](http://localhost:3000).

## Scripts

| Commande        | Rôle                                  |
| --------------- | ------------------------------------- |
| `npm run dev`   | Serveur de développement              |
| `npm run build` | Build de production                   |
| `npm run start` | Lance le build de production          |
| `npm run lint`  | Vérifie le code avec ESLint           |

## Variables d'environnement

À renseigner dans `.env.local`, qui n'est jamais commité.

| Variable     | Rôle                                                     |
| ------------ | -------------------------------------------------------- |
| `API_URL`    | Adresse du backend (obligatoire)                         |
| `AI_API_URL` | Adresse de base du fournisseur d'IA, sans `/` final      |
| `AI_API_KEY` | Clé d'API du fournisseur d'IA                            |
| `AI_MODEL`   | Modèle utilisé                                           |

Sans les variables `AI_*`, l'application fonctionne normalement : seul l'assistant IA affiche une erreur.

## Assistant IA

Sur la page d'un projet, le bouton « IA » génère des tâches à partir d'une description libre. Les propositions peuvent être modifiées, supprimées ou affinées par un nouveau message avant d'être ajoutées au projet.

Le fournisseur par défaut est [Groq](https://console.groq.com), avec le modèle `openai/gpt-oss-20b`. Une clé gratuite se crée dans [la console Groq](https://console.groq.com/keys). Elle reste côté serveur et n'est jamais envoyée au navigateur.

Pour changer de fournisseur ou de modèle, vérifier que l'API est compatible avec celle d'OpenAI et que le modèle accepte `reasoning_effort` et les réponses au format `json_schema`.
