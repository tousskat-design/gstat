# gstat

[![Open in Bolt](https://bolt.new/static/open-in-bolt.svg)](https://bolt.new/~/sb1-2ltkqmc7)

## Préparer la production

L’application utilise React, TypeScript et Vite, avec Supabase pour les données et l’authentification.

1. Copier `.env.production.example` vers `.env.production.local`.
2. Renseigner l’URL et la clé publique du projet Supabase de **gstat** dans ce fichier. Les fichiers `*.local` sont ignorés par Git.
3. Installer et vérifier le projet :

```sh
npm ci
npm run typecheck
npm run build
```

Vite produit le dossier `dist/`. Les variables Supabase sont intégrées au moment de la compilation ; leur absence empêche l’application de démarrer dans le navigateur, même si la compilation réussit.

## Hébergement de gstatlab.org sur le VPS

- Utiliser un dossier et une configuration de site dédiés à gstat, indépendants des fichiers, services et bases de données de SCEA.
- Publier uniquement le contenu de `dist/` comme racine web de gstatlab.org.
- Configurer le serveur pour renvoyer `index.html` lorsqu’une route React, telle que `/formations` ou `/contact`, ne correspond pas à un fichier.
- Prévoir un certificat HTTPS propre à gstatlab.org.
- Vérifier le pointage existant du domaine en lecture seule. Le déploiement demandé ne prévoit aucune modification des DNS. Si le domaine ne pointe pas déjà vers le VPS, l’activation sur ce domaine reste bloquée.
- Examiner la configuration active du VPS avant d’ajouter le site, valider la configuration du serveur web et vérifier la disponibilité de SCEA avant et après l’activation de gstat.

La publication sur le VPS, le certificat et le bon fonctionnement du formulaire de contact doivent être vérifiés dans l’environnement de production.

## Contrôles GitHub avant publication

Le workflow `.github/workflows/gstat-readiness.yml` vérifie la compilation, la présence des paramètres et le pointage public de `gstatlab.org`. Il ne se connecte pas au VPS et ne modifie aucun site ni aucun enregistrement DNS.

Les paramètres attendus dans **Settings → Secrets and variables → Actions** sont :

| Nom | Type |
| --- | --- |
| `GSTAT_SSH_HOST` | Variable ou secret : IP ou nom du VPS |
| `GSTAT_SSH_USER` | Variable ou secret : utilisateur SSH |
| `GSTAT_SSH_PORT` | Variable ou secret facultatif ; 22 par défaut |
| `GSTAT_SSH_PRIVATE_KEY` | Secret : clé privée de l’accès réservé à gstat |
| `GSTAT_SSH_KNOWN_HOSTS` | Secret : identité du serveur SSH vérifiée au préalable |
| `VITE_SUPABASE_URL` | Variable ou secret : URL du projet gstat |
| `VITE_SUPABASE_ANON_KEY` | Variable ou secret : clé publique du projet gstat |

Le contrôle s’arrête si un paramètre obligatoire manque ou si le pointage direct ne peut pas être confirmé. Un domaine servi par un proxy nécessite une vérification complémentaire. Le rapport indique la présence des paramètres sans afficher leurs valeurs.

Un contrôle réussi ne valide pas l’authentification SSH, la configuration du serveur web ou Supabase. Leur vérification et l’activation du site restent nécessaires avant de considérer le déploiement comme terminé.
