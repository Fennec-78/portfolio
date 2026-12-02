---
title: Platformer Laser
slug: platformer
pitch: Un platformer 2D à énigmes sous Unreal Engine. On guide un laser avec des miroirs, des leviers, des plaques de pression et des blocs à pousser pour franchir chaque niveau.
type: [Équipe, Cours]
status: Terminé
featured: true
order: 4

role: Level design, de A à Z
team: 3 personnes
duration: 2 jours, les 26 et 27 novembre 2025
engine: Unreal Engine
languages: []
tools: [Paper2D, Git, GitHub]
platforms: [Windows]
disciplines: [Level design]

# [média] medias-sources/platformer/vignette.mp4 : le joueur tourne un miroir et le laser rebondit jusqu'à sa cible
# thumbnail:
#   webm: /media/platformer/vignette.webm
#   mp4: /media/platformer/vignette.mp4
#   poster: ./platformer/vignette.jpg
#   alt: "Le joueur tourne un miroir et le laser rebondit jusqu'à sa cible."

# [média] medias-sources/platformer/hero.mp4 : traversée complète du niveau
# hero:
#   kind: video
#   webm: /media/platformer/hero.webm
#   mp4: /media/platformer/hero.mp4
#   poster: ./platformer/hero.jpg
#   alt: "Traversée complète du niveau, énigme après énigme."
#   caption: "Le niveau en entier."

contributions:
  - "**Level design, de A à Z** : conception et construction du niveau en tilemap Paper2D (`TileMap_Demo`, `Map_Demo`), et placement des énigmes, des obstacles et des pics."
  - "TODO : compléter avec les étapes de ton travail (blockout, tests, itérations) si tu veux les détailler ici."

systems:
  - name: Level design du niveau
    problem: "TODO : le problème à résoudre, en une ou deux phrases (ex. apprendre au joueur les mécaniques du laser, des miroirs, des leviers et des blocs une par une, puis les combiner, le tout dans un seul niveau)."
    solution:
      - "TODO : ta démarche, avec des valeurs concrètes : ordre d'introduction des mécaniques, nombre d'énigmes, placement des pics et des points de difficulté, réglages faits en testant (hauteur des plateformes par rapport au saut, longueur des trous par rapport au dash)."
    components: [TileMap_Demo, Map_Demo]
    # [média] medias-sources/platformer/niveau.png : capture du niveau entier dans l'éditeur (vue de la tilemap complète)
    # media:
    #   kind: image
    #   src: ./platformer/niveau.png
    #   alt: "Vue d'ensemble du niveau dans l'éditeur : la tilemap complète avec les énigmes placées."
    #   caption: "Le niveau entier, dans l'éditeur."

learnings:
  - "TODO : 2 ou 3 points sur ce que tu as appris sur ce projet ou ce que tu ferais autrement."

# gallery:
  # [média] medias-sources/platformer/debut.png : début du niveau
  # - kind: image
  #   src: ./platformer/debut.png
  #   alt: "Début du niveau : le joueur face à la première énigme."
  #   caption: "La première énigme."
  # [média] medias-sources/platformer/enigme.png : une énigme combinant miroirs, leviers et blocs
  # - kind: image
  #   src: ./platformer/enigme.png
  #   alt: "Une énigme qui combine miroirs, levier et bloc à pousser."
  #   caption: "Une énigme plus avancée."

# Le repo est privé : pas de lien vers le code.
links: {}
---

Platformer Laser est un jeu de plateforme 2D réalisé à 3 en deux jours dans le cadre d'un cours, sous Unreal Engine 5.6 avec Paper2D. Chaque niveau est une énigme : le joueur oriente des miroirs, actionne des leviers, pousse des blocs sur des plaques de pression pour amener un laser jusqu'à sa cible. J'ai fait tout le level design, de la conception à la construction du niveau.

TODO : en une ou deux phrases, ce qui rend ce projet intéressant de ton point de vue.
