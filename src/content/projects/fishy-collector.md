---
title: FishyCollector
slug: fishy-collector
pitch: Un jeu de pêche à collectionner sous Unreal Engine 5. On pêche avec un QTE, on complète un bestiaire de poissons, on vend ses prises et on achète de meilleures cannes pour explorer d'autres coins de pêche.
type: [Équipe, Cours]
status: Terminé
featured: true
order: 3

role: "Level design des deux cartes, collisions et déplacements du joueur (TODO : à confirmer)"
team: 6 personnes
duration: Du 5 mars au 27 avril 2026
engine: Unreal Engine
languages: [Blueprints]
tools: [Git, GitHub, JetBrains Rider]
platforms: ["TODO : plateforme (ex. Windows)"]
disciplines: [Level design, Gameplay]

contributions:
  - "**Déplacements du joueur** : création du personnage pêcheur et de son contrôle (`BP_Pecheur`, `BP_PecheurController`, `BP_PecheurGameMode`, mapping d'entrées `IMC_Default`), puis ajout du personnage final et de ses animations."
  - "**Carte 1, le village portuaire** : première version de la carte, puis refonte en village de pêcheurs, avec la végétation et un easter egg."
  - "**Carte 2, le lac** : terrain peint (couches d'herbe et de terre), décor, zone de pêche, puis ajout d'une grotte."
  - "**Collisions** : entre le joueur et l'eau, sur l'hameçon (`BP_FishingHook`) et la zone de pêche (`BP_FishPool`), et sur les bâtiments importés du village."
  - "**Tutoriel** : widget `WBP_Tuto` et icône de guidage `WBP_GuideIcon`, reliés au shop (`BP_Shop`) et au rangement des cannes (`BP_FishingRodStorage`)."
  - "TODO : relire et confirmer cette liste, tirée de mes commits sur le repo."

systems:
  - name: Collisions entre le joueur, l'eau et la ligne
    problem: "TODO : le problème à résoudre, en une ou deux phrases (ex. le joueur ne doit pas entrer dans l'eau, mais l'hameçon doit pouvoir y tomber et détecter la zone de pêche)."
    solution:
      - "TODO : comment tu as réglé les collisions, avec des valeurs concrètes (canaux ou profils de collision, volumes bloquants autour de l'eau, réponse de l'hameçon face à `BP_FishPool`)."
    components: [BP_FishPool, BP_FishingHook, BP_Pecheur]

  - name: Construction des deux cartes
    problem: "TODO : le problème à résoudre (ex. donner à chaque carte une identité distincte et guider le joueur vers les points de pêche, le shop et le rangement des cannes)."
    solution:
      - "TODO : ta démarche de level design (blockout, placement des zones de pêche, chemins, repères visuels, collisions sur les assets importés), avec des chiffres si possible (taille de la carte, nombre de zones de pêche)."
    components: [Map1, Map2, BP_FishPool]

learnings:
  - "TODO : 2 ou 3 points sur ce que tu as appris sur ce projet ou ce que tu ferais autrement."

# TODO : ajouter des captures des deux cartes (thumbnail, gallery) et une vidéo si possible.
links:
  repo: https://github.com/Multislache/FishyCollector
---

FishyCollector est un jeu de pêche développé à 6 sous Unreal Engine 5.6. Le joueur pêche grâce à un QTE, enregistre ses prises dans un bestiaire avec leur poids et leur taille, les revend et achète de nouvelles cannes au shop. Le jeu compte deux cartes : un village portuaire et un lac. Je me suis surtout occupé de ces deux cartes, des collisions et des déplacements du joueur.

TODO : en une ou deux phrases, ce qui rend ce projet intéressant de ton point de vue (et confirmer qu'il s'agit d'un projet de cours).
