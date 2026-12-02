---
title: Lil' Sbires
slug: lil-sbires
pitch: Un jeu coopératif en ligne à 4 joueurs. Des monstres doivent s'allier pour enlever une princesse, mais un seul d'entre eux remporte la récompense.
type: [Équipe, Personnel]
status: En cours
featured: true
order: 1

role: Réseau, lobby, interface et système de classes
team: 2 personnes
duration: Depuis juillet 2026
engine: Unity
languages: [C#]
tools: [Netcode for GameObjects, Steamworks, Multiplayer Play Mode, Git, GitHub]
platforms: [Windows]
disciplines: [Réseau, UX/UI, Gameplay]

# [média] medias-sources/lil-sbires/vignette.mp4 : les monstres avancent ensemble dans la cité, l'un d'eux porte la princesse
# thumbnail:
#   webm: /media/lil-sbires/vignette.webm
#   mp4: /media/lil-sbires/vignette.mp4
#   poster: ./lil-sbires/vignette.jpg
#   alt: "Des monstres traversent la cité ensemble ; l'un d'eux porte la princesse."

# [média] medias-sources/lil-sbires/hero.mp4 : une partie : lobby, largage, infiltration, enlèvement de la princesse (ou un lien YouTube)
# hero:
#   kind: video
#   webm: /media/lil-sbires/hero.webm
#   mp4: /media/lil-sbires/hero.mp4
#   poster: ./lil-sbires/hero.jpg
#   alt: "Une partie de Lil' Sbires, du lobby jusqu'à l'enlèvement de la princesse."
#   caption: "Une partie complète à plusieurs joueurs."

contributions:
  - "**Connexion en ligne** : lobbies Steam (Facepunch.Steamworks, 4 joueurs maximum, invitations depuis l'overlay Steam) et mode LAN par adresse IP avec UnityTransport, pour tester sans Steam."
  - "**Lobby** : scène dédiée avec choix de la classe et des compétences, récapitulatif du loadout, liste des joueurs, boutons Prêt et Lancer, décompte de 5 s annulable."
  - "**Classes et compétences** : `PlayerClass` synchronise la classe et les compétences de chaque joueur. 2 classes (Ogre, Gobelin) et 6 compétences en ScriptableObjects, avec cooldowns et HUD en jeu."
  - "**Reconnexion en cours de partie** : un joueur qui se déconnecte revient à sa position, avec sa couleur, son pseudo et son loadout, sans repasser par le lobby."
  - "**Lancement et fin de partie** : écran de chargement partagé jusqu'au largage, retour automatique des clients au menu quand l'hôte quitte, retour au lobby après l'écran de fin."
  - "**Intérieur du donjon** : déplacé dans sa propre scène, chargée en plus de la ville et reliée par des portails."
  - "**Interface** : écran titre, crédits, menu principal, menu pause persistant entre les scènes."
  - "**Documentation technique** pour l'équipe : guide réseau, modèle d'autorité, reconnexion, intérieur du donjon."

systems:
  - name: Reconnexion en cours de partie
    problem: Un joueur qui crashait ou perdait la connexion repartait de zéro. Il devait repasser par le lobby, refaire son loadout et réapparaissait au point de départ, avec parfois une autre couleur.
    solution:
      - "**Sauvegarde** : côté serveur, l'état du joueur (position, couleur, pseudo) est capturé dans `OnNetworkDespawn`. La première version passait par `OnClientDisconnectCallback`, mais Netcode for GameObjects détruit l'objet du joueur *avant* d'appeler ce callback : la sauvegarde ne trouvait jamais rien."
      - "**Identifiant stable** : les sessions sont indexées par SteamID, ou par pseudo en LAN, car l'identifiant réseau du client change à chaque connexion."
      - "**Retour** : à la reconnexion, le client envoie une requête au serveur, qui le fait réapparaître à sa position sauvée et lui rend sa couleur. Le loadout est restauré localement, sans passer par le lobby."
      - "**Téléportation** : écrire `transform.position` ne suffisait pas, le `CharacterController` ramenait le joueur à son ancienne position moins d'une seconde après. La téléportation passe par `TeleportTo()`, qui resynchronise le controller, et par un RPC chez le propriétaire, puisque le mouvement est géré par le client."
      - "**Sécurité** : au lancement, l'hôte fige la liste des joueurs et ferme le lobby Steam. Seuls les membres de cette liste peuvent ensuite se reconnecter."
    components: [ReconnectionManager, PlayerIdentity, PlayerMovement, SessionRoster, SessionGate]
    # [média] medias-sources/lil-sbires/reconnexion.mp4 : un joueur quitte loin du spawn, relance le jeu et réapparaît au même endroit
    # media:
    #   kind: video
    #   webm: /media/lil-sbires/reconnexion.webm
    #   mp4: /media/lil-sbires/reconnexion.mp4
    #   poster: ./lil-sbires/reconnexion.jpg
    #   alt: "Un joueur quitte la partie, relance le jeu et réapparaît à l'endroit exact où il était, avec la même couleur et le même HUD."
    #   caption: "Reconnexion : position, couleur, pseudo et loadout restaurés."

  - name: Du lobby au largage
    problem: "Les 4 joueurs doivent partir ensemble, avec le bon loadout, et sans voir la carte vide pendant qu'elle charge. Or Netcode for GameObjects ne prévient les clients de charger qu'une fois la carte de l'hôte prête : leur écran de chargement arrivait en retard."
    solution:
      - "**Modèle d'autorité hybride** : chaque client gère le mouvement de son propre personnage, le serveur gère tout l'état partagé (dégâts, objets, sessions, scores)."
      - "**Lancement** : Lancer démarre un décompte de 5 s visible par tous. L'hôte peut l'annuler, et un joueur qui se désiste, part ou arrive l'arrête."
      - "**Chargement** : à la fin du décompte, l'hôte ouvre l'écran de chargement chez tout le monde, puis lance le chargement 0,3 s après. L'écran affiche qui charge encore, d'après une liste tenue par le serveur, et reste jusqu'à l'ouverture du largage."
      - "**Joueurs lents** : un joueur qui charge encore au bout de 60 s est laissé de côté, puis arrive au sol par le système de reconnexion."
      - "**Débit** : la file de réception du transport passe de 128 à 512 paquets, car elle débordait chez le client pendant le chargement de l'île."
    components: [ReadyCheckManager, PlayerSpawnController, LoadingScreen, LobbyUI]
    # [média] medias-sources/lil-sbires/lancement.mp4 : lobby : classes, Prêt, décompte de 5 s, écran de chargement, ouverture du largage
    # media:
    #   kind: video
    #   webm: /media/lil-sbires/lancement.webm
    #   mp4: /media/lil-sbires/lancement.mp4
    #   poster: ./lil-sbires/lancement.jpg
    #   alt: "Les joueurs choisissent leur classe et passent prêts. Le décompte de 5 secondes se lance, l'écran de chargement liste ceux qui chargent encore, puis le largage s'ouvre."
    #   caption: "Du lobby au largage, tous ensemble."

  - name: L'intérieur du donjon dans sa propre scène
    problem: "L'intérieur du donjon devait pouvoir grandir sans toucher à la ville. Mais charger une autre carte de façon classique ferait basculer les 4 joueurs, alors qu'un joueur doit pouvoir être au trône pendant que les autres sont dehors."
    solution:
      - "**Scène additive** : l'intérieur est une scène `CastleInterior`, chargée en plus de la ville et placée 5 km à l'est de l'île."
      - "**Portails** : la porte du donjon est un trigger côté serveur qui téléporte le joueur, avec un fondu au noir chez lui seul et un délai anti-rebond."
      - "**Princesse** : quand son porteur fait un saut de plus de 25 m, elle est téléportée avec lui au lieu de glisser à travers la carte."
      - "**Outil d'éditeur** : un menu déplace l'intérieur et la princesse dans la nouvelle scène, et laisse dans la ville la coque du bâtiment et le portail d'entrée."
    components: [CastleInstance, CastlePortal, Princess, PlayerSpawnController]
    # [média] medias-sources/lil-sbires/donjon.mp4 : un joueur passe la porte du donjon, arrive à l'intérieur et ressort en portant la princesse
    # media:
    #   kind: video
    #   webm: /media/lil-sbires/donjon.webm
    #   mp4: /media/lil-sbires/donjon.mp4
    #   poster: ./lil-sbires/donjon.jpg
    #   alt: "Un joueur franchit la porte du donjon, l'écran passe au noir, il arrive à l'intérieur, puis ressort en portant la princesse."
    #   caption: "Entrée et sortie du donjon par portail."

learnings:
  - "Ne jamais compter sur l'objet d'un joueur dans un callback de déconnexion : il est déjà détruit. Un état à conserver se capture au despawn."
  - "Sur l'hôte, un RPC ne passe pas par le réseau : il s'exécute tout de suite, dans la pile de l'appelant. Une boucle qui déclenche un RPC modifiant la collection qu'elle parcourt plante, d'où un bug où un seul pseudo s'affichait dans le lobby."
  - "Tester à plusieurs dès le début avec Multiplayer Play Mode, et documenter chaque piège réseau pour que l'équipe ne retombe pas dedans."
  - "TODO : relire ces points et les reformuler avec tes mots."

# gallery:
  # [média] medias-sources/lil-sbires/lobby.png : lobby : choix de la classe et des compétences
  # - kind: image
  #   src: ./lil-sbires/lobby.png
  #   alt: "Lobby : à gauche le loadout du joueur et le bouton Prêt, à droite la liste des joueurs."
  #   caption: "Le lobby, avec le choix de la classe et des compétences."
  # [média] medias-sources/lil-sbires/hud.png : HUD en jeu
  # - kind: image
  #   src: ./lil-sbires/hud.png
  #   alt: "HUD en jeu : nom de la classe et cinq emplacements de compétences en bas de l'écran."
  #   caption: "Le HUD en jeu."
  # [média] medias-sources/lil-sbires/chargement.png : écran de chargement avec la liste des joueurs
  # - kind: image
  #   src: ./lil-sbires/chargement.png
  #   alt: "Écran de chargement qui liste les joueurs qui chargent encore."
  #   caption: "L'écran de chargement partagé."

# Le repo est privé : pas de lien vers le code.
links: {}
---

Lil' Sbires est un jeu coopératif en ligne à 4 joueurs, développé à deux sous Unity 6 avec Netcode for GameObjects. Les joueurs incarnent des monstres de bas étage, ogres ou gobelins, envoyés enlever une princesse dans une cité assiégée. La coopération est obligatoire, mais un seul joueur remporte la récompense à la fin. Je m'occupe de toute la partie en ligne (Steam, lobby, reconnexion, lancement de partie), des menus et du système de classes. Mon binôme s'occupe du combat, des PNJ, de l'objectif et du largage.

TODO : en une ou deux phrases, ce qui rend ce projet intéressant de ton point de vue.
