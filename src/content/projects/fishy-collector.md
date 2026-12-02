---
title: FishyCollector
slug: fishy-collector
pitch: Un jeu de pêche à collectionner sous Unreal Engine 5. On pêche avec un QTE, on complète un bestiaire de poissons, on vend ses prises et on achète de meilleures cannes pour explorer d'autres coins de pêche.
type: [Équipe, Cours]
status: Terminé
featured: true
order: 3

role: Level design des deux cartes et collisions avec le décor
team: 6 personnes
duration: Du 5 mars au 27 avril 2026
engine: Unreal Engine
languages: [Blueprints]
tools: [Git, GitHub, JetBrains Rider]
platforms: [Windows]
disciplines: [Level design]

# [média] medias-sources/fishy-collector/vignette.mp4 : le pêcheur marche sur un ponton du village et lance sa ligne
# thumbnail:
#   webm: /media/fishy-collector/vignette.webm
#   mp4: /media/fishy-collector/vignette.mp4
#   poster: ./fishy-collector/vignette.jpg
#   alt: "Le pêcheur avance sur un ponton du village portuaire et lance sa ligne dans l'eau."

# [média] medias-sources/fishy-collector/hero.mp4 : tour des deux cartes puis une prise
# hero:
#   kind: video
#   webm: /media/fishy-collector/hero.webm
#   mp4: /media/fishy-collector/hero.mp4
#   poster: ./fishy-collector/hero.jpg
#   alt: "Visite du village portuaire et du lac, puis une prise de poisson."
#   caption: "Les deux cartes, du port au lac."

contributions:
  - "**Carte 1, le village portuaire** : première version de la carte, puis refonte en village de pêcheurs, avec la végétation."
  - "**Carte 2, le lac** : terrain peint (couches d'herbe et de terre), décor, zone de pêche, puis ajout d'une grotte."
  - "**Easter egg** caché dans la carte du village."
  - "**Collisions avec le décor** : entre la canne à pêche et l'eau où l'on peut pêcher (`BP_FishingHook`, `BP_FishPool`), entre le joueur et l'eau, et sur les bâtiments importés du village."

systems:
  - name: Collisions entre la canne, l'eau et le joueur
    problem: "L'eau doit réagir différemment selon ce qui la touche : l'hameçon de la canne doit pouvoir y tomber et détecter une zone où l'on peut pêcher, alors que le joueur ne doit pas pouvoir y entrer. TODO : à reformuler si besoin."
    solution:
      - "TODO : comment tu as réglé les collisions, avec des valeurs concrètes (canaux ou profils de collision, volumes bloquants autour de l'eau, réponse de l'hameçon face à `BP_FishPool`)."
    components: [BP_FishPool, BP_FishingHook, BP_Pecheur]
    # [média] medias-sources/fishy-collector/collisions.mp4 : le joueur bute contre le bord de l'eau, puis l'hameçon tombe dans la zone de pêche
    # media:
    #   kind: video
    #   webm: /media/fishy-collector/collisions.webm
    #   mp4: /media/fishy-collector/collisions.mp4
    #   poster: ./fishy-collector/collisions.jpg
    #   alt: "Le joueur bute contre le bord de l'eau, puis lance sa ligne : l'hameçon tombe dans l'eau et la zone de pêche réagit."
    #   caption: "Le joueur reste au bord, l'hameçon passe."

  - name: Construction des deux cartes
    problem: "TODO : le problème à résoudre (ex. donner à chaque carte une identité distincte et guider le joueur vers les points de pêche, le shop et le rangement des cannes)."
    solution:
      - "TODO : ta démarche de level design (blockout, placement des zones de pêche, chemins, repères visuels, collisions sur les assets importés), avec des chiffres si possible (taille de la carte, nombre de zones de pêche)."
    components: [Map1, Map2, BP_FishPool]
    # [média] medias-sources/fishy-collector/cartes.mp4 : survol en caméra libre des deux cartes
    # media:
    #   kind: video
    #   webm: /media/fishy-collector/cartes.webm
    #   mp4: /media/fishy-collector/cartes.mp4
    #   poster: ./fishy-collector/cartes.jpg
    #   alt: "Survol du village portuaire puis du lac et de sa grotte."
    #   caption: "Les deux cartes que j'ai construites."

learnings:
  - "TODO : 2 ou 3 points sur ce que tu as appris sur ce projet ou ce que tu ferais autrement."

# gallery:
  # [média] medias-sources/fishy-collector/village.png : vue du village portuaire
  # - kind: image
  #   src: ./fishy-collector/village.png
  #   alt: "Le village portuaire : maisons, port et bateaux au bord de l'eau."
  #   caption: "Carte 1, le village portuaire."
  # [média] medias-sources/fishy-collector/lac.png : vue du lac
  # - kind: image
  #   src: ./fishy-collector/lac.png
  #   alt: "Le lac entouré d'herbe, avec un banc et la zone de pêche."
  #   caption: "Carte 2, le lac."
  # [média] medias-sources/fishy-collector/grotte.png : la grotte de la carte du lac
  # - kind: image
  #   src: ./fishy-collector/grotte.png
  #   alt: "L'entrée de la grotte de la carte du lac."
  #   caption: "La grotte."
  # [média] medias-sources/fishy-collector/easter-egg.png : l'easter egg du village
  # - kind: image
  #   src: ./fishy-collector/easter-egg.png
  #   alt: "L'easter egg caché dans le village."
  #   caption: "L'easter egg du village."

links:
  repo: https://github.com/Multislache/FishyCollector
---

FishyCollector est un jeu de pêche développé à 6 sous Unreal Engine 5.6. Le joueur pêche grâce à un QTE, enregistre ses prises dans un bestiaire avec leur poids et leur taille, les revend et achète de nouvelles cannes au shop. Le jeu compte deux cartes : un village portuaire et un lac. C'était un projet de cours. Je me suis occupé du level design des deux cartes, easter egg compris, et des collisions avec le décor.

TODO : en une ou deux phrases, ce qui rend ce projet intéressant de ton point de vue.
