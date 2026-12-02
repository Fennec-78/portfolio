---
title: Chat
slug: chat
pitch: Un jeu du chat multijoueur sous Unreal Engine en C++. Le chat doit toucher un autre joueur pour lui passer le rôle. Au bout de 2 minutes, celui qui est encore le chat a perdu.
type: Personnel
status: Terminé
featured: true
order: 2

role: "Développement complet : gameplay, réseau, interface (TODO : à confirmer)"
team: "Solo (TODO : à confirmer)"
duration: Du 26 mars au 2 mai 2026
engine: Unreal Engine
languages: [C++, Blueprints]
tools: [Git, GitHub]
platforms: ["TODO : plateforme (ex. Windows)"]
disciplines: [Réseau, Gameplay, UX/UI]

contributions:
  - "**Boucle de jeu complète** : menu principal, lobby, partie, retour au lobby, avec des classes séparées pour chaque étape (`MainMenu*`, `Lobby*`, `Game*` : GameMode, GameState, PlayerState, PlayerController)."
  - "**Lobby** : liste des joueurs mise à jour en direct, choix du pseudo et du personnage, bouton Prêt et décompte de lancement."
  - "**Gameplay** : attribution aléatoire du rôle de chat, attaque animée pour toucher un joueur, chrono de manche synchronisé, écran de fin de partie."
  - "**Découverte des parties sur le réseau local** : une API HTTP de sessions écrite à la main sur des sockets, trouvée par broadcast UDP."
  - "**Interface** : menu principal, menu options, menu pause, HUD, liste des parties, crédits et écran de chargement entre les cartes."
  - "TODO : relire et confirmer cette liste, tirée de mes commits sur le repo."

systems:
  - name: Trouver une partie sans taper d'adresse IP
    problem: Sur un réseau local, les joueurs doivent voir les parties ouvertes sans connaître l'adresse IP de l'hôte et sans serveur dédié à lancer à part.
    solution:
      - "**Découverte** : au lancement, le `GameInstance` envoie `CHAT_API_DISCOVER` en broadcast UDP sur le port 8081 et attend une réponse pendant 2 s."
      - "**Élection** : si un autre PC répond `CHAT_API_HERE:<ip>`, le jeu utilise son API sur `http://<ip>:8080`. Sinon, c'est lui qui démarre l'API et répond aux broadcasts suivants. Le premier PC lancé devient ainsi le serveur de sessions."
      - "**API de sessions** : un petit serveur HTTP sur socket TCP, sans bibliothèque. Il lit la requête à la main et expose `GET /sessions`, `POST /sessions` et `POST /sessions/delete`, avec des réponses en JSON."
      - "**Cycle de vie** : l'hôte d'un lobby enregistre sa session (IP et port 7777) dès sa connexion et la supprime quand il quitte. Seul l'hôte d'une session peut la supprimer."
      - "**Threads** : l'écoute réseau tourne sur des threads de fond (`AsyncTask`). La liste des sessions est protégée par un `FCriticalSection`, et les résultats reviennent sur le Game Thread avant de toucher au jeu."
    components: [FApiDiscovery, FSessionApiServer, UMyGameInstance, ALobbyGameMode]

  - name: Le rôle du chat et la manche
    problem: Tous les joueurs doivent voir le même état de partie (qui est le chat, temps restant, fin de manche), alors que chaque client a sa propre horloge et sa propre latence.
    solution:
      - "**Autorité serveur** : le GameMode tire le chat au hasard dès que 2 joueurs sont présents. Le rôle est un booléen répliqué sur le `PlayerState`."
      - "**Toucher** : l'attaque passe par un RPC serveur, l'animation est diffusée à tous par un multicast. 0,3 s plus tard, le serveur fait un sweep sphérique (rayon 50, portée 200 unités) devant le chat. Le transfert du rôle n'est accepté que si l'appelant est bien le chat."
      - "**Chrono** : la manche dure 120 s. Le serveur réplique l'heure de fin, et chaque client estime le décalage avec l'horloge du serveur en gardant l'aller-retour le plus court (`décalage = heure serveur − heure client − RTT / 2`). Tous les HUD affichent ainsi le même temps."
      - "**Fin de manche** : à la fin du chrono, l'état de fin est répliqué, puis tout le monde retourne au lobby au bout de 5 s par un `ServerTravel` sans coupure (seamless travel)."
    components: [AGameGameMode, AGameGameState, AGamePlayerState, AGameCharacter, AGamePlayerController]

  - name: Du lobby à la partie
    problem: Lancer la partie au bon moment, avec le personnage choisi par chaque joueur, et masquer les chargements de carte.
    solution:
      - "**Décompte** : le premier joueur prêt déclenche un décompte de 30 s. À la fin, la partie se lance s'il y a au moins 2 joueurs prêts, sinon le décompte est annulé."
      - "**Personnage choisi** : le mesh sélectionné dans le lobby est stocké sur le `PlayerState`, qui est conservé pendant le voyage vers la carte de jeu. Il est appliqué au personnage 0,1 s après son apparition."
      - "**Écran de chargement** : le widget est ajouté directement au viewport du moteur, et pas à la carte. Il survit donc au déchargement de la carte et est retiré une fois la nouvelle chargée, avec un fondu caméra de 0,6 s."
    components: [ALobbyGameMode, ALobbyGameState, ALobbyPlayerState, UMyGameInstance]

learnings:
  - "TODO : 2 ou 3 points sur ce que tu as appris sur ce projet ou ce que tu ferais autrement."
  - "TODO (piste) : le jeton `Bearer` envoyé à l'API est le pseudo du joueur, ce n'est pas une vraie authentification. Et la suppression de session vise toujours `127.0.0.1`, donc elle échoue quand l'API tourne sur un autre PC. À garder, ou à retirer si tu ne veux pas en parler."

# Le repo est privé : pas de lien vers le code.
# TODO : ajouter une vidéo de gameplay (links.video ou hero) et des captures (gallery).
links: {}
---

Chat reprend le jeu du chat de la cour de récréation, en ligne. Un joueur tiré au hasard est le chat et doit en toucher un autre pour lui passer le rôle avant la fin du chrono. J'ai développé tout le projet en C++ sous Unreal Engine : la boucle menu, lobby et partie, la réplication de l'état de jeu, et une API maison pour trouver les parties sur le réseau local.

TODO : en une ou deux phrases, ce qui rend ce projet intéressant de ton point de vue (et préciser s'il s'agit d'un projet de cours).
