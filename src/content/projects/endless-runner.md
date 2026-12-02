---
title: Endless Runner
slug: endless-runner
pitch: Un endless runner en 3D sous Unreal Engine, avec une piste générée au fil de la course, des obstacles, un score et une difficulté qui augmente.
type: [Équipe, Cours]
status: Terminé
featured: false
order: 5

role: Génération procédurale du sol
team: 6 personnes
duration: 1 semaine, du 16 au 23 février 2026
engine: Unreal Engine
languages: [Blueprints, C++]
tools: [Git, GitHub]
platforms: [Windows]
disciplines: [Gameplay]

# [média] medias-sources/endless-runner/vignette.mp4 : le coureur file sur la piste et esquive un obstacle
# thumbnail:
#   webm: /media/endless-runner/vignette.webm
#   mp4: /media/endless-runner/vignette.mp4
#   poster: ./endless-runner/vignette.jpg
#   alt: "Le coureur file sur la piste et esquive un obstacle."

# [média] medias-sources/endless-runner/hero.mp4 : une course jusqu'au game over
# hero:
#   kind: video
#   webm: /media/endless-runner/hero.webm
#   mp4: /media/endless-runner/hero.mp4
#   poster: ./endless-runner/hero.jpg
#   alt: "Une course : la piste défile, les obstacles se multiplient jusqu'au game over."
#   caption: "Une course complète."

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
    # [média] medias-sources/endless-runner/generation.mp4 : vue éloignée : les tuiles apparaissent devant le coureur et disparaissent derrière
    # media:
    #   kind: video
    #   webm: /media/endless-runner/generation.webm
    #   mp4: /media/endless-runner/generation.mp4
    #   poster: ./endless-runner/generation.jpg
    #   alt: "Vue éloignée de la piste : de nouvelles tuiles apparaissent devant le coureur et disparaissent derrière lui."
    #   caption: "La piste générée au fil de la course."

learnings:
  - "TODO : 2 ou 3 points sur ce que tu as appris sur ce projet ou ce que tu ferais autrement."

# gallery:
  # [média] medias-sources/endless-runner/course.png : la course en cours avec le score
  # - kind: image
  #   src: ./endless-runner/course.png
  #   alt: "Le coureur sur la piste, le score affiché à l'écran."
  #   caption: "En pleine course."

links:
  repo: https://github.com/BASile15/EndlessRunner
---

Deuxième travail pratique du cours « Réalisation d'un jeu vidéo » à l'UQAC. Le joueur court sur une piste générée au fil de la partie. Les obstacles apparaissent de façon procédurale, le score s'accumule et la difficulté augmente progressivement.

TODO : en une ou deux phrases, ce qui rend ce projet intéressant de ton point de vue.
