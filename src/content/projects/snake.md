---
title: Snake
slug: snake
pitch: Un Snake sous Unity 6 avec des bonus et des malus de vitesse, et un top 10 des scores sauvegardé même après la fermeture du jeu.
type: Équipe
status: Terminé
featured: true
order: 2

role: "Interface : menu principal et écran de fin de partie (TODO : à confirmer)"
team: "6 personnes (TODO : à confirmer)"
duration: 1 semaine, du 25 au 31 janvier 2026
engine: Unity 6 (6000.3.5f1)
languages: [C#]
tools: [TextMesh Pro, Visual Studio, Git, GitHub]
platforms: ["TODO : plateforme (ex. Windows)"]
disciplines: [UX/UI]

thumbnail:
  poster: ./snake/game.png
  alt: Partie de Snake, un serpent bleu avance sur une grille en damier vert vers une pomme rouge.

contributions:
  - "**Menu principal** : scène `Menu` et script `MainMenu`, avec les boutons Jouer et Quitter."
  - "**Écran de fin de partie** : script `GameOverScreen`, appelé à la mort du serpent depuis `Snake`. Il affiche le score et le meilleur score, puis propose Rejouer ou Retour menu."
  - "**Correctif** de l'interface de fin de partie dans la scène `Snake`."
  - "TODO : relire et confirmer cette liste, tirée de mes commits sur le repo."

systems:
  - name: Fin de partie et navigation entre les scènes
    problem: Quand le serpent meurt, la partie doit s'arrêter net. Le joueur doit voir son résultat, puis choisir de rejouer ou de revenir au menu.
    solution:
      - "**Déclenchement** : `Snake.Die()` fige déjà la partie avec `Time.timeScale = 0`. J'y ai branché l'appel `GameOverScreen.Setup(score, highScore)`."
      - "**Affichage** : l'écran s'active, affiche « Score » et « Best » avec TextMesh Pro et masque le HUD de jeu."
      - "**Sortie** : Rejouer recharge la scène `Snake`, Retour menu charge la scène `Menu`. Les deux remettent `Time.timeScale` à 1 avant de changer de scène, sinon la nouvelle scène démarrerait figée."
    components: [GameOverScreen, MainMenu]
    diagram:
      file: ./snake/flux-scenes.svg
      alt: "Schéma de navigation. Le menu mène à la partie par le bouton Jouer. La mort du serpent ouvre l'écran de fin de partie, qui renvoie à la partie avec Rejouer ou au menu avec Retour menu."

learnings:
  - "TODO : 2 ou 3 points sur ce que tu as appris sur ce projet ou ce que tu ferais autrement."

gallery:
  - kind: image
    src: ./snake/menu.png
    alt: Menu principal de Snake sur un damier vert. Titre rouge, boutons Jouer et Quitter au centre, bouton Crédit en bas à droite, et à gauche les 10 meilleurs scores avec leur date et leur heure.
    caption: Menu principal, avec le top 10 des scores sauvegardés.
  - kind: image
    src: ./snake/game.png
    alt: Partie en cours. Le serpent bleu se dirige vers une pomme, un piment est posé plus loin sur la grille. En haut, Score 15 et Best 33.
    caption: En partie, avec le score et le meilleur score en haut de l'écran.
  - kind: image
    src: ./snake/gameOver.png
    alt: Écran de fin de partie par-dessus la grille assombrie. Texte Game over, Score 15, Best 33, boutons Rejouer et Retour menu.
    caption: Écran de fin de partie, que j'ai programmé.

links:
  repo: https://github.com/BASile15/Snake
---

Premier travail pratique du cours « Réalisation d'un jeu vidéo » à l'UQAC. Le jeu reprend les règles du Snake classique et ajoute des bonus et des malus qui changent la vitesse du serpent. Les 10 meilleurs scores sont sauvegardés et restent affichés au menu après la fermeture du jeu.

TODO : en une ou deux phrases, ce qui rend ce projet intéressant de ton point de vue.
