---
title: Endless Runner
slug: endless-runner
pitch: Un endless runner en 3D sous Unreal Engine, avec une piste générée au fil de la course, des obstacles, un score et une difficulté qui augmente.
type: [Équipe, Cours]
status: Terminé
featured: false
order: 5

role: "Génération procédurale du sol (TODO : à confirmer)"
team: "6 personnes (TODO : à confirmer)"
duration: 1 semaine, du 16 au 23 février 2026
engine: Unreal Engine
languages: [Blueprints, C++]
tools: [Git, GitHub]
platforms: ["TODO : plateforme (ex. Windows)"]
disciplines: [Gameplay]

contributions:
  - "**Mise en place du projet** : création du projet Unreal et du `.gitignore` partagé par l'équipe."
  - "**Génération procédurale du sol** : première version, avec `BP_Floor`, `BP_RunnerGameMode` et la carte `Runner_Map`."
  - "TODO : relire et confirmer cette liste, tirée de mes commits sur le repo, et compléter si besoin."

systems:
  - name: Génération procédurale du sol
    problem: "TODO : le problème à résoudre, en une ou deux phrases."
    solution:
      - "TODO : comment les tuiles de sol sont créées puis supprimées, avec des valeurs concrètes (longueur d'une tuile, nombre de tuiles générées d'avance, moment de la suppression)."
    components: [BP_Floor, BP_RunnerGameMode]

learnings:
  - "TODO : 2 ou 3 points sur ce que tu as appris sur ce projet ou ce que tu ferais autrement."

links:
  repo: https://github.com/BASile15/EndlessRunner
---

Deuxième travail pratique du cours « Réalisation d'un jeu vidéo » à l'UQAC. Le joueur court sur une piste générée au fil de la partie. Les obstacles apparaissent de façon procédurale, le score s'accumule et la difficulté augmente progressivement.

TODO : en une ou deux phrases, ce qui rend ce projet intéressant de ton point de vue.
