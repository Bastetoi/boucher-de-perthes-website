# Reste à faire

## Contenu (bloquant pour la V1)
- [ ] Mentions légales : siège (fait)
- [ ] Zoo : valider le résumé et la saison, dates et liens AssoConnect (lieu : 40 rue Boucher de Perthes, Lille, fait)
- [ ] Prochaines dates : jour, heure, lieu, prix, lien AssoConnect de chaque date (un fichier par date dans `web/src/content/events/`)
- [x] Texte de présentation de la troupe (à relire)
- [ ] Actualités Facebook / Instagram à relayer (`web/src/content/news/`)
- [ ] Accord des personnes photographiées pour les photos de l'accueil (dont le public)

## Décisions à prendre
- [ ] Ancienne photo d'accueil encore dans l'historique git du repo public : réécrire l'historique ou laisser (voir échange)
- [x] Domaine acheté chez Cloudflare : `lesboucherdeperthes.com` (`site` mis à jour dans `web/astro.config.mjs`)
- [ ] Logo : original vectoriel perdu, version recréée dans `brand/` (à remplacer si retrouvé)

## Technique
- [ ] Script d'optimisation des photos (originaux hors repo, versions réduites versionnées), cf. ADR 0006
- [ ] Dockerfile + `docker-compose.yml` (Caddy + site statique, arm64 pour la Pi 5), cf. ADR 0002
- [ ] Exposition via Cloudflare Tunnel (`cloudflared`)
- [x] Alerte de santé du tunnel Cloudflare (email), cf. ADR 0010
- [x] Pages `/maintenance-5xx.html` et `/maintenance-1xxx.html` en ligne ; enregistrement dans Cloudflare refusé par le plan Free, pages par défaut conservées, cf. ADR 0010
- [x] UptimeRobot sur `https://lesboucherdeperthes.com/?check=uptime`, test `docker compose stop web` / `up -d` concluant (2026-11-08)
- [x] Version TLS minimale relevée à 1.2 (2026-11-08)
- [x] `www` redirige (301) vers l'apex, chemin et paramètres conservés (2026-11-08)
- [x] Alertes SQL 502/530 et latence de l'origine créées (email), cf. ADR 0010
- [ ] Protection de `main` : PR obligatoire, checks `ci / web`, `pr-lint / title`, `pr-lint / commits`, squash uniquement
- [ ] Déploiement automatique à la release (image GHCR arm64 + mise à jour côté Pi), cf. ADR 0009, en dernier
- [ ] Publier la V1 en mergeant la PR de release-please quand le contenu est prêt

## Référencement
- [x] Sitemap (`/sitemap.xml`), `robots.txt`, titres et descriptions avec « théâtre amateur » et « Lille », image de partage 1200×630, JSON-LD `TheaterGroup` sur l'accueil et `TheaterEvent` enrichi (image, interprète, adresse)
- [x] Google Search Console : propriété Domaine validée sur le compte de la troupe (TXT `google-site-verification` dans Cloudflare, à ne pas supprimer), sitemap envoyé (2026-11-28)
- [x] Bing Webmaster Tools (alimente aussi DuckDuckGo et Ecosia) : site importé depuis Search Console, sitemap soumis (2026-11-28)
- [ ] Lien vers le site dans la bio Instagram, la page Facebook et la page AssoConnect
- [ ] Demander un lien aux lieux de représentation et s'inscrire dans les agendas culturels lillois
- [ ] Remplacer le lien Facebook `share/…` par l'URL publique de la page (`SITE.facebook`), plus fiable pour `sameAs`

## Décisions déjà prises
- Nom : « Les Boucher de Perthes » (Boucher = nom de famille)
- Accueil en vue large : accordéon vertical de 5 photos, teinte bordeaux sur les bandes repliées, bandes décoratives ; téléphone et tablette : photo unique
- Variante « faisceau de lumière » abandonnée
