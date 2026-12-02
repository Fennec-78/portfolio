---
title: Platformer Laser
slug: platformer
pitch: Un platformer 2D à énigmes sous Unreal Engine. On guide un laser avec des miroirs, des leviers, des plaques de pression et des blocs à pousser pour franchir chaque niveau.
type: Équipe
status: Terminé
featured: true
order: 4

role: Tout le level design, et le système de vie
team: 3 personnes
duration: 2 jours, les 26 et 27 novembre 2025
engine: Unreal Engine
languages: [Blueprints, C++]
tools: [Git, GitHub]
platforms: ["TODO : plateforme (ex. Windows)"]
disciplines: [Level design, Gameplay]

contributions:
  - "**Level design, de A à Z** : conception et construction du niveau en tilemap Paper2D (`TileMap_Demo`, `Map_Demo`), et placement des énigmes, des obstacles et des pics."
  - "**Système de vie** : vies du joueur affichées en cœurs dans un widget (`WBP_HeartDisplay`) et pics qui blessent le joueur (`BP_Pic`), branchés sur `BP_PlayerCharacter`."
  - "**Réglages du personnage** : vitesse de saut passée de 200 à 250 et paramètres du double saut et du dash exposés à l'éditeur (TODO : à confirmer)."
  - "**Intégration** : fusion de la branche du système de vie avec celle des leviers, des plaques de pression et des blocs à pousser, et résolution des conflits."
  - "TODO : relire et confirmer cette liste, tirée de mes commits sur le repo."

systems:
  - name: Level design du niveau
    problem: "TODO : le problème à résoudre, en une ou deux phrases (ex. apprendre au joueur les mécaniques du laser, des miroirs, des leviers et des blocs une par une, puis les combiner, le tout dans un seul niveau)."
    solution:
      - "TODO : ta démarche, avec des valeurs concrètes : ordre d'introduction des mécaniques, nombre d'énigmes, placement des pics et des points de difficulté, réglages faits en testant (hauteur des plateformes par rapport au saut à 250, longueur des trous par rapport au dash)."
    components: [TileMap_Demo, Map_Demo]

  - name: Vies et dégâts
    problem: "TODO : le problème à résoudre, en une ou deux phrases (ex. donner au joueur un droit à l'erreur dans les passages à pics, et le lui montrer clairement à l'écran)."
    solution:
      - "TODO : comment fonctionne le système, avec des valeurs concrètes (nombre de vies, dégâts d'un pic, invincibilité après un coup, ce qui se passe à 0 vie)."
    components: [WBP_HeartDisplay, BP_Pic, BP_PlayerCharacter]

learnings:
  - "TODO : 2 ou 3 points sur ce que tu as appris sur ce projet ou ce que tu ferais autrement."

# Le repo est privé : pas de lien vers le code.
# TODO : ajouter des captures du niveau (thumbnail, gallery) ou une courte vidéo.
links: {}
---

Platformer Laser est un jeu de plateforme 2D réalisé à 3 en deux jours sous Unreal Engine 5.6, avec Paper2D. Chaque niveau est une énigme : le joueur oriente des miroirs, actionne des leviers, pousse des blocs sur des plaques de pression pour amener un laser jusqu'à sa cible. J'ai fait tout le level design, de la conception à la construction du niveau, ainsi que le système de vie.

TODO : en une ou deux phrases, ce qui rend ce projet intéressant de ton point de vue, et préciser le cadre (cours, game jam ou autre).
