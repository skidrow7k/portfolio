'use strict';
/* ==========================================================================
   Traduções da página (pt → en / es)
   O HTML fica em português. Este arquivo troca cada texto, atributo alt,
   aria-label e title pela versão no idioma escolhido. Para adicionar ou
   mudar uma tradução, edite a lista abaixo: [português, inglês, espanhol].
   O texto em português tem de ser igual ao do HTML (espaços extras não contam).
   ========================================================================== */
const I18N_ROWS = [
  // ---------- barra e geral ----------
  ['pular para o conteúdo', 'skip to content', 'saltar al contenido'],
  ['SKIDZZ, início', 'SKIDZZ, home', 'SKIDZZ, inicio'],
  ['Seções', 'Sections', 'Secciones'],
  ['Início', 'Home', 'Inicio'],
  ['Contato', 'Contact', 'Contacto'],
  ['Tema', 'Theme', 'Tema'],
  ['Idioma', 'Language', 'Idioma'],
  ['Branco', 'White', 'Blanco'],
  ['Cinza', 'Gray', 'Gris'],
  ['Escuro azulado', 'Dark blue', 'Oscuro azulado'],
  ['Escuro cinzento', 'Dark gray', 'Oscuro gris'],
  ['(abre em nova aba)', '(opens in a new tab)', '(se abre en una pestaña nueva)'],

  // ---------- início ----------
  ['Desenvolvedor Roblox · Bots para Discord', 'Roblox developer · Discord bots', 'Desarrollador de Roblox · Bots para Discord'],
  ['Crio jogos, mapas, sistemas e modelos 3D no Roblox Studio, e bots que deixam comunidades do Discord mais organizadas.',
   'I make games, maps, systems and 3D models in Roblox Studio, plus bots that keep Discord communities organized.',
   'Creo juegos, mapas, sistemas y modelos 3D en Roblox Studio, y bots que mantienen organizadas las comunidades de Discord.'],
  ['Ver trabalhos no Roblox', 'See my Roblox work', 'Ver trabajos en Roblox'],
  ['Falar comigo', 'Get in touch', 'Hablar conmigo'],
  ['Ferramentas', 'Tools', 'Herramientas'],
  ['Interfaces (GUI)', 'Interfaces (GUI)', 'Interfaces (GUI)'],
  ['Foto de perfil de SKIDZZ, em preto e branco: boné, óculos escuros e moletom, em frente a uma porta cheia de adesivos',
   'Black-and-white profile photo of SKIDZZ: cap, sunglasses and hoodie, in front of a door covered in stickers',
   'Foto de perfil de SKIDZZ en blanco y negro: gorra, gafas de sol y sudadera, frente a una puerta llena de pegatinas'],
  ['jogo próprio no Roblox', 'own game on Roblox', 'juego propio en Roblox'],
  ['bots de Discord no ar', 'Discord bots online', 'bots de Discord activos'],
  ['comunidades no Discord', 'Discord communities', 'comunidades en Discord'],
  ['sistemas em Luau', 'systems in Luau', 'sistemas en Luau'],

  // ---------- roblox ----------
  ['Jogos, mapas, sistemas, modelos 3D e interfaces que eu crio no Roblox Studio.',
   'Games, maps, systems, 3D models and interfaces I make in Roblox Studio.',
   'Juegos, mapas, sistemas, modelos 3D e interfaces que creo en Roblox Studio.'],
  ['Avatar de SKIDZZ no Roblox tirando uma selfie na praia, com colete tático e óculos',
   'SKIDZZ’s Roblox avatar taking a selfie on the beach, wearing a tactical vest and glasses',
   'Avatar de SKIDZZ en Roblox haciéndose una selfie en la playa, con chaleco táctico y gafas'],
  ['Meu perfil no Roblox', 'My Roblox profile', 'Mi perfil en Roblox'],
  ['Me adicione, veja meus jogos e grupos, ou me chame para jogar.',
   'Add me, check out my games and groups, or invite me to play.',
   'Agrégame, mira mis juegos y grupos, o invítame a jugar.'],
  ['Abrir perfil no Roblox ↗', 'Open Roblox profile ↗', 'Abrir perfil en Roblox ↗'],
  ['Filtrar trabalhos do Roblox', 'Filter Roblox work', 'Filtrar trabajos de Roblox'],
  ['Tudo', 'All', 'Todo'],
  ['Projetos', 'Projects', 'Proyectos'],
  ['Mapas', 'Maps', 'Mapas'],
  ['Sistemas', 'Systems', 'Sistemas'],
  ['Modelagem', 'Modeling', 'Modelado'],
  ['Interfaces', 'Interfaces', 'Interfaces'],

  ['jogo próprio', 'own game', 'juego propio'],
  ['Um baile funk de rua no Roblox, montado em volta de um paredão gigante: playlist sincronizada, luzes que batem com a música, VIP, equipes, arena, loja e muito mais. Faço o código, os mapas, os modelos e as interfaces.',
   'A Brazilian street funk party on Roblox, built around a giant sound wall: synced playlist, lights that hit with the music, VIP, teams, arena, shop and much more. I do the code, the maps, the models and the interfaces.',
   'Una fiesta de funk callejero en Roblox, montada alrededor de una pared de sonido gigante: playlist sincronizada, luces al ritmo de la música, VIP, equipos, arena, tienda y mucho más. Hago el código, los mapas, los modelos y las interfaces.'],
  ['Discord do jogo ↗', 'Game’s Discord ↗', 'Discord del juego ↗'],
  ['experiência profissional', 'professional work', 'experiencia profesional'],
  ['Experiência de futebol brasileiro no Roblox ligada à marca sportv. Contribuí com design gráfico, modelagem 3D, animações e partes da interface.',
   'A Brazilian football experience on Roblox tied to the sportv brand. I contributed graphic design, 3D modeling, animations and parts of the interface.',
   'Experiencia de fútbol brasileño en Roblox vinculada a la marca sportv. Aporté diseño gráfico, modelado 3D, animaciones y partes de la interfaz.'],
  ['Jogar no Roblox ↗', 'Play on Roblox ↗', 'Jugar en Roblox ↗'],

  ['mapa', 'map', 'mapa'],
  ['A rua do Bailão', 'The Bailão street', 'La calle del Bailão'],
  ['Um mapa de baile de rua com áreas pensadas para o jogador circular, se encontrar e voltar. O tutorial passa a câmera por cada uma delas:',
   'A street party map with areas designed for players to walk around, meet up and come back to. The tutorial sweeps the camera through each one:',
   'Un mapa de fiesta callejera con zonas pensadas para que el jugador circule, se encuentre con otros y vuelva. El tutorial pasa la cámara por cada una:'],
  ['Paredão', 'Sound wall', 'Pared de sonido'],
  ['— o palco principal, com a parede de som e as luzes da festa', '— the main stage, with the sound wall and the party lights', '— el escenario principal, con la pared de sonido y las luces de la fiesta'],
  ['— bar e ponto de encontro', '— bar and meeting spot', '— bar y punto de encuentro'],
  ['— loja de estilo e roupas', '— style and clothing shop', '— tienda de estilo y ropa'],
  ['Área VIP', 'VIP area', 'Zona VIP'],
  ['— espaço só para quem tem VIP', '— VIP-only space', '— espacio solo para quienes tienen VIP'],
  ['— partidas públicas e rankeadas', '— public and ranked matches', '— partidas públicas y clasificatorias'],
  ['Estande', 'Stand', 'Puesto'],
  ['— onde ficam os itens e as armas', '— where the items and weapons are', '— donde están los objetos y las armas'],
  ['Trabalho de Gari', 'Street sweeper job', 'Trabajo de barrendero'],
  ['— emprego para ganhar PC$ limpando a rua', '— a job to earn PC$ by cleaning the street', '— un trabajo para ganar PC$ limpiando la calle'],
  ['Com ciclo de dia e noite e chuva.', 'With a day/night cycle and rain.', 'Con ciclo de día y noche y lluvia.'],
  ['Rua do Bailão à noite com o paredão BABYSHARK aceso, feixes de luz no céu e o telão do Bailão ao fundo',
   'The Bailão street at night with the BABYSHARK sound wall lit up, light beams in the sky and the Bailão big screen in the background',
   'La calle del Bailão de noche con la pared de sonido BABYSHARK encendida, haces de luz en el cielo y la pantalla gigante del Bailão al fondo'],
  ['Mesa de plástico com cerveja na frente do Bar do Serrão, com a placa acesa e varal de lâmpadas',
   'Plastic table with beer in front of Bar do Serrão, with its sign lit and a string of light bulbs',
   'Mesa de plástico con cerveza frente al Bar do Serrão, con el letrero encendido y una guirnalda de bombillas'],
  ['Ponto do Skidrow com luzes de Natal e personagens de gorro de Papai Noel numa mesa de madeira',
   'Ponto do Skidrow with Christmas lights and characters in Santa hats at a wooden table',
   'Ponto do Skidrow con luces de Navidad y personajes con gorro de Papá Noel en una mesa de madera'],
  ['Moto vermelha estacionada na rua de paralelepípedo à noite, com Papai Noel e luzes de Natal ao fundo',
   'Red motorcycle parked on the cobblestone street at night, with Santa Claus and Christmas lights in the background',
   'Moto roja estacionada en la calle empedrada de noche, con Papá Noel y luces de Navidad al fondo'],
  ['A rua', 'The street', 'La calle'],
  ['Vista aérea da comunidade do Bailão à noite, com casas de janelas acesas, fios e neve',
   'Aerial view of the Bailão neighborhood at night, with lit windows, power lines and snow',
   'Vista aérea del barrio del Bailão de noche, con ventanas encendidas, cables y nieve'],
  ['Vista de cima', 'From above', 'Vista desde arriba'],
  ['Vista aérea da arena à noite, com prédios, torres de energia e fumaça vermelha',
   'Aerial view of the arena at night, with buildings, power towers and red smoke',
   'Vista aérea de la arena de noche, con edificios, torres eléctricas y humo rojo'],

  ['— feitos em Luau para o Bailão do PC', '— made in Luau for Bailão do PC', '— hechos en Luau para Bailão do PC'],
  ['Tela de carregamento', 'Loading screen', 'Pantalla de carga'],
  ['Tela de carregamento própria que pré-carrega GUIs, sons, emotes e o mapa, com limites de tempo para nunca prender o jogador.',
   'Custom loading screen that preloads GUIs, sounds, emotes and the map, with time limits so players never get stuck.',
   'Pantalla de carga propia que precarga GUIs, sonidos, emotes y el mapa, con límites de tiempo para que el jugador nunca se quede atascado.'],
  ['Tutorial com NPC', 'NPC tutorial', 'Tutorial con NPC'],
  ['O Junin recebe o jogador novo, conversa numa caixa de diálogo com texto digitado e faz um tour de câmera pelo mapa.',
   'Junin welcomes new players, talks in a dialogue box with typewriter text and gives a camera tour of the map.',
   'Junin recibe al jugador nuevo, habla en un cuadro de diálogo con texto que se escribe solo y hace un recorrido de cámara por el mapa.'],
  ['VIP mensal (assinatura), vitalício (Game Pass) e grátis, ganho jogando, convidando amigos e no primeiro acesso.',
   'Monthly VIP (subscription), lifetime VIP (Game Pass) and free VIP, earned by playing, inviting friends and on first join.',
   'VIP mensual (suscripción), vitalicio (Game Pass) y gratis, que se gana jugando, invitando amigos y en el primer acceso.'],
  ['Loja & PC$', 'Shop & PC$', 'Tienda y PC$'],
  ['Moeda do jogo, loja com abas, presentes, inventário e hotbar.', 'In-game currency, tabbed shop, gifts, inventory and hotbar.', 'Moneda del juego, tienda con pestañas, regalos, inventario y hotbar.'],
  ['Paredão de som', 'Sound wall', 'Pared de sonido'],
  ['Playlist sincronizada entre jogadores, com detecção de batida para as luzes e efeitos.', 'Playlist synced across players, with beat detection driving the lights and effects.', 'Playlist sincronizada entre jugadores, con detección de ritmo para las luces y los efectos.'],
  ['Equipes', 'Teams', 'Equipos'],
  ['Criar e gerir equipes, chat de equipe, skins de equipe e rankings por semana e temporada.', 'Create and manage teams, team chat, team skins and weekly and seasonal rankings.', 'Crear y gestionar equipos, chat de equipo, skins de equipo y rankings semanales y por temporada.'],
  ['Painel MOD', 'MOD panel', 'Panel MOD'],
  ['Voar, moonwalk, velocidade, clones, mini palco, sofá, tamanho do personagem, chuva, dia/noite e teleporte.', 'Fly, moonwalk, speed, clones, mini stage, couch, character size, rain, day/night and teleport.', 'Volar, moonwalk, velocidad, clones, mini escenario, sofá, tamaño del personaje, lluvia, día/noche y teletransporte.'],
  ['Montarias', 'Mounts', 'Monturas'],
  ['Montarias compradas na loja que andam ao lado do dono, com animações de andar, correr e montar.', 'Mounts bought in the shop that walk beside their owner, with walk, run and ride animations.', 'Monturas compradas en la tienda que caminan junto a su dueño, con animaciones de caminar, correr y montar.'],
  ['Combate', 'Combat', 'Combate'],
  ['Armas brancas, armas de fogo, mira e arena com partidas públicas e rankeadas.', 'Melee weapons, firearms, aiming and an arena with public and ranked matches.', 'Armas blancas, armas de fuego, mira y arena con partidas públicas y clasificatorias.'],
  ['Batalha de dança', 'Dance battle', 'Batalla de baile'],
  ['Duelo de dança para jogadores VIP.', 'Dance duel for VIP players.', 'Duelo de baile para jugadores VIP.'],
  ['Eventos limitados', 'Limited events', 'Eventos limitados'],
  ['Eventos criados no painel do jogo que são anunciados sozinhos no Discord.', 'Events created in the game panel that get announced on Discord automatically.', 'Eventos creados en el panel del juego que se anuncian solos en Discord.'],
  ['Suporte & logs', 'Support & logs', 'Soporte y logs'],
  ['Pedidos de suporte e logs de cada servidor, enviados ao Discord pela Open Cloud.', 'Support requests and logs from every server, sent to Discord through Open Cloud.', 'Solicitudes de soporte y logs de cada servidor, enviados a Discord mediante Open Cloud.'],
  ['Emotes & chat', 'Emotes & chat', 'Emotes y chat'],
  ['Emotes, balões de chat com "digitando" e figurinhas, cores de nick e auras.', 'Emotes, chat bubbles with "typing" indicator and stickers, name colors and auras.', 'Emotes, burbujas de chat con "escribiendo" y stickers, colores de nombre y auras.'],
  ['Ragdoll & sprint', 'Ragdoll & sprint', 'Ragdoll y sprint'],
  ['Ragdoll, correr com Shift, andar devagar com Alt e botões para celular.', 'Ragdoll, sprint with Shift, slow walk with Alt and mobile buttons.', 'Ragdoll, correr con Shift, caminar despacio con Alt y botones para móvil.'],

  ['A parede de som do Bailão: colunas, telas, faixas, rodas e estrutura de metal, com texturas feitas para ela.', 'The Bailão sound wall: speakers, screens, banners, wheels and a metal frame, with textures made just for it.', 'La pared de sonido del Bailão: altavoces, pantallas, pancartas, ruedas y estructura de metal, con texturas hechas para ella.'],
  ['Salgados', 'Snacks', 'Bocadillos'],
  ['Props de comida para o bar e para a loja do jogo.', 'Food props for the bar and the in-game shop.', 'Props de comida para el bar y la tienda del juego.'],
  ['Modelos & animações', 'Models & animations', 'Modelos y animaciones'],
  ['Modelagem 3D e animações feitas para a SPORTV Land.', '3D modeling and animations made for SPORTV Land.', 'Modelado 3D y animaciones hechas para SPORTV Land.'],
  ['Interface do Bailão', 'Bailão interface', 'Interfaz del Bailão'],
  ['Menu, loja, painel VIP, painel MOD, inventário, perfil, notificações, configurações e o diálogo do tutorial. Também faço os ícones, badges, emojis e as artes das recompensas.', 'Menu, shop, VIP panel, MOD panel, inventory, profile, notifications, settings and the tutorial dialogue. I also make the icons, badges, emojis and reward art.', 'Menú, tienda, panel VIP, panel MOD, inventario, perfil, notificaciones, ajustes y el diálogo del tutorial. También hago los íconos, insignias, emojis y las artes de las recompensas.'],
  ['Partes da interface', 'Interface pieces', 'Partes de la interfaz'],
  ['Telas e elementos de interface feitos para a SPORTV Land.', 'Screens and interface elements made for SPORTV Land.', 'Pantallas y elementos de interfaz hechos para SPORTV Land.'],
  ['Efeito de fogo feito no Roblox Studio com partículas, texturas e luz.', 'Fire effect made in Roblox Studio with particles, textures and light.', 'Efecto de fuego hecho en Roblox Studio con partículas, texturas y luz.'],
  ['Vídeo: Fire VFX', 'Video: Fire VFX', 'Video: Fire VFX'],
  ['Seu navegador não reproduz vídeo.', 'Your browser can’t play this video.', 'Tu navegador no puede reproducir video.'],
  ['Veja no YouTube', 'Watch it on YouTube', 'Míralo en YouTube'],
  ['Ver no YouTube ↗', 'Watch on YouTube ↗', 'Ver en YouTube ↗'],

  // ---------- bots ----------
  ['Bots para Discord', 'Discord bots', 'Bots para Discord'],
  ['Bots que eu programei para os meus servidores. Eles ficam online 24 horas e cuidam de tarefas que antes eram feitas à mão.', 'Bots I coded for my servers. They stay online 24/7 and handle tasks that used to be done by hand.', 'Bots que programé para mis servidores. Están en línea las 24 horas y se encargan de tareas que antes se hacían a mano.'],
  ['Ícone do Junin BOT: personagem do Roblox com headset, óculos escuros e camisa de suporte, fazendo joinha', 'Junin BOT icon: a Roblox character with a headset, sunglasses and a support shirt, giving a thumbs up', 'Ícono de Junin BOT: personaje de Roblox con auriculares, gafas de sol y camiseta de soporte, haciendo un pulgar arriba'],
  ['O bot do servidor do', 'The bot for the', 'El bot del servidor de'],
  ['. Liga o Discord ao jogo: verifica contas do Roblox, mostra quem está jogando, traz os logs e o suporte de dentro do jogo e cuida da comunidade.', ' server. It connects Discord to the game: verifies Roblox accounts, shows who’s playing, brings in-game logs and support into Discord and looks after the community.', '. Conecta Discord con el juego: verifica cuentas de Roblox, muestra quién está jugando, trae los logs y el soporte del juego y cuida de la comunidad.'],
  ['Entrar no servidor ↗', 'Join the server ↗', 'Entrar al servidor ↗'],
  ['Comandos do Junin BOT', 'Junin BOT commands', 'Comandos de Junin BOT'],
  ['geral', 'general', 'general'],
  ['vincula a conta do Roblox e libera os cargos', 'links your Roblox account and unlocks roles', 'vincula la cuenta de Roblox y desbloquea los roles'],
  ['sincroniza os cargos com o grupo do Roblox', 'syncs roles with the Roblox group', 'sincroniza los roles con el grupo de Roblox'],
  ['perfil do Roblox e estatísticas no jogo', 'Roblox profile and in-game stats', 'perfil de Roblox y estadísticas en el juego'],
  ['nível, PC$, likes, equipe e VIP', 'level, PC$, likes, team and VIP', 'nivel, PC$, likes, equipo y VIP'],
  ['servidores abertos e jogadores online agora', 'open servers and players online right now', 'servidores abiertos y jugadores en línea ahora'],
  ['evento limitado que está rolando', 'the limited event that’s live now', 'el evento limitado que está activo'],
  ['sugestões e bugs do jogo', 'game suggestions and bug reports', 'sugerencias y bugs del juego'],
  ['um "Instagram" dentro do servidor, com curtidas e comentários', 'an "Instagram" inside the server, with likes and comments', 'un "Instagram" dentro del servidor, con likes y comentarios'],
  ['equipes', 'teams', 'equipos'],
  ['top 10 equipes da semana', 'top 10 teams of the week', 'top 10 equipos de la semana'],
  ['donos de equipe publicam recrutamento com banner', 'team owners post recruitment with a banner', 'los dueños de equipo publican reclutamientos con banner'],
  ['moderação', 'moderation', 'moderación'],
  ['logs de um membro no Discord', 'a member’s Discord logs', 'logs de un miembro en Discord'],
  ['logs de um jogador dentro do jogo', 'a player’s in-game logs', 'logs de un jugador dentro del juego'],
  ['comunidade & dev', 'community & dev', 'comunidad y dev'],
  ['aviso com imagem ou vídeo', 'announcement with an image or video', 'aviso con imagen o video'],
  ['aviso em todos os servidores do jogo', 'announcement in every game server', 'aviso en todos los servidores del juego'],
  ['cria um evento limitado no jogo', 'creates a limited event in the game', 'crea un evento limitado en el juego'],
  ['sorteios (afiliados gerem os seus)', 'giveaways (affiliates run their own)', 'sorteos (los afiliados gestionan los suyos)'],
  ['avisa vídeos novos do YouTube e TikTok', 'announces new YouTube and TikTok videos', 'avisa de videos nuevos de YouTube y TikTok'],
  ['O que ele faz sozinho', 'What it does on its own', 'Lo que hace solo'],
  ['Suporte do jogo', 'Game support', 'Soporte del juego'],
  ['Suporte feito dentro do jogo vira tópico no Discord, e a resposta da staff volta para o jogador.', 'Support requests made in-game become Discord threads, and the staff reply goes back to the player.', 'El soporte pedido dentro del juego se convierte en un hilo de Discord, y la respuesta del staff vuelve al jugador.'],
  ['Logs do jogo', 'Game logs', 'Logs del juego'],
  ['Tudo o que acontece em cada servidor chega ao #logs-ingame, agrupado por servidor.', 'Everything that happens in each server lands in #logs-ingame, grouped by server.', 'Todo lo que pasa en cada servidor llega a #logs-ingame, agrupado por servidor.'],
  ['Partidas ao vivo', 'Live matches', 'Partidas en vivo'],
  ['Partidas da arena ao vivo, com botão para entrar no servidor da partida.', 'Live arena matches, with a button to join the match’s server.', 'Partidas de la arena en vivo, con un botón para entrar al servidor de la partida.'],
  ['Top likes, horas, consumidores, ricassos, equipes, arena e XP, desenhados como imagem com pódio.', 'Top likes, hours, spenders, richest players, teams, arena and XP, drawn as an image with a podium.', 'Top likes, horas, consumidores, más ricos, equipos, arena y XP, dibujados como imagen con podio.'],
  ['Eventos', 'Events', 'Eventos'],
  ['Eventos limitados criados no jogo são anunciados e viram eventos do servidor.', 'Limited events created in the game are announced and turned into server events.', 'Los eventos limitados creados en el juego se anuncian y se convierten en eventos del servidor.'],
  ['Jogadores online', 'Players online', 'Jugadores en línea'],
  ['O status do bot mostra quantas pessoas estão jogando agora.', 'The bot’s status shows how many people are playing right now.', 'El estado del bot muestra cuántas personas están jugando ahora.'],
  ['Tickets de suporte por mensagem direta, com notas internas da staff.', 'Support tickets through direct messages, with internal staff notes.', 'Tickets de soporte por mensaje directo, con notas internas del staff.'],
  ['Anti-divulgação', 'Anti-advertising', 'Anti-publicidad'],
  ['Apaga convites de outros servidores e registra no #logs.', 'Deletes invites to other servers and records it in #logs.', 'Borra invitaciones de otros servidores y lo registra en #logs.'],
  ['Convites', 'Invites', 'Invitaciones'],
  ['Mostra quem convidou quem, mesmo com convites de uso único.', 'Shows who invited whom, even with single-use invites.', 'Muestra quién invitó a quién, incluso con invitaciones de un solo uso.'],
  ['Formulários', 'Forms', 'Formularios'],
  ['Formulário de staff em 3 etapas e registro com idade, plataforma e cor do nome.', '3-step staff application and sign-up with age, platform and name color.', 'Formulario de staff en 3 pasos y registro con edad, plataforma y color del nombre.'],
  ['Redes sociais', 'Social media', 'Redes sociales'],
  ['Posts novos do Threads, YouTube e TikTok anunciados sozinhos.', 'New Threads, YouTube and TikTok posts announced automatically.', 'Publicaciones nuevas de Threads, YouTube y TikTok anunciadas solas.'],
  ['Boas-vindas', 'Welcome', 'Bienvenida'],
  ['Boas-vindas, despedida, lembrete de verificação e aviso de bot online/offline.', 'Welcome and goodbye messages, verification reminder and bot online/offline notice.', 'Bienvenida, despedida, recordatorio de verificación y aviso de bot en línea/desconectado.'],

  ['Logo do Lizzard BOT: um lagarto em gradiente', 'Lizzard BOT logo: a gradient lizard', 'Logo de Lizzard BOT: un lagarto en degradado'],
  ['O bot da', 'The bot for', 'El bot de'],
  [', servidor para quem cria áudios para o Roblox. Faz no próprio Discord o que antes era feito à mão num editor de áudio.', ', a server for people who make audio for Roblox. It does right inside Discord what used to be done by hand in an audio editor.', ', un servidor para quienes crean audios para Roblox. Hace en el propio Discord lo que antes se hacía a mano en un editor de audio.'],
  ['Comandos do Lizzard BOT', 'Lizzard BOT commands', 'Comandos de Lizzard BOT'],
  ['áudio', 'audio', 'audio'],
  ['recebe MP3, OGG ou WAV e devolve pronto: tom, velocidade, ganho com limitador, abertura,', 'takes MP3, OGG or WAV and returns it ready: pitch, speed, gain with a limiter, intro,', 'recibe MP3, OGG o WAV y lo devuelve listo: tono, velocidad, ganancia con limitador, apertura,'],
  ['e encerramento. Loudness, pitch ±12 semitons, saída MP3 ou OGG e intro própria para Audio Makers, Staff e Boosters', 'and outro. Loudness, pitch ±12 semitones, MP3 or OGG output and a custom intro for Audio Makers, Staff and Boosters', 'y cierre. Loudness, tono ±12 semitonos, salida MP3 u OGG e intro propia para Audio Makers, Staff y Boosters'],
  ['baixa música em MP3 de links do YouTube, SoundCloud ou Spotify', 'downloads music as MP3 from YouTube, SoundCloud or Spotify links', 'descarga música en MP3 desde enlaces de YouTube, SoundCloud o Spotify'],
  ['transforma texto em áudio, em várias línguas e velocidades', 'turns text into audio, in several languages and speeds', 'convierte texto en audio, en varios idiomas y velocidades'],
  ['4 usos grátis por dia e +1 token a cada 2 convidados; staff e boosters são ilimitados, e um uso que falha é devolvido', '4 free uses per day and +1 token for every 2 invites; staff and boosters are unlimited, and a failed use is refunded', '4 usos gratis por día y +1 token cada 2 invitados; staff y boosters son ilimitados, y un uso que falla se devuelve'],
  ['staff dá ou tira tokens bônus', 'staff gives or removes bonus tokens', 'el staff da o quita tokens extra'],
  ['staff & geral', 'staff & general', 'staff y general'],
  ['envia uma embed personalizada num canal', 'sends a custom embed to a channel', 'envía un embed personalizado a un canal'],
  ['predefinições de áudio', 'audio presets', 'ajustes de audio'],
  ['duração máxima', 'max length', 'duración máxima'],
  ['por arquivo', 'per file', 'por archivo'],
  ['4/dia', '4/day', '4/día'],
  ['usos grátis', 'free uses', 'usos gratis'],
  ['Loja', 'Shop', 'Tienda'],
  ['Painel de produto com menu, carrinho num tópico privado, pagamento por Pix (QR code e copia e cola) ou cartão, entrega e feedback.', 'Product panel with a menu, a cart in a private thread, payment by Pix (QR code or copy-paste) or card, delivery and feedback.', 'Panel de producto con menú, carrito en un hilo privado, pago por Pix (código QR o copiar y pegar) o tarjeta, entrega y feedback.'],
  ['Atendimento estilo modmail: o membro fala por DM e a staff responde no tópico.', 'Modmail-style support: the member writes by DM and staff reply in the thread.', 'Atención estilo modmail: el miembro escribe por DM y el staff responde en el hilo.'],
  ['Entrada e saída com banner e cargo Membro automático.', 'Join and leave messages with a banner and an automatic Member role.', 'Entrada y salida con banner y rol de Miembro automático.'],
  ['Aviso de online e offline no #bot-status com um banner ASCII em gradiente.', 'Online and offline notices in #bot-status with a gradient ASCII banner.', 'Aviso de en línea y desconectado en #bot-status con un banner ASCII en degradado.'],
  ['Organização', 'Organization', 'Organización'],
  ['Cada comando só funciona no canal dele.', 'Each command only works in its own channel.', 'Cada comando solo funciona en su propio canal.'],
  ['Feito com JavaScript, Node.js, discord.js e FFmpeg.', 'Built with JavaScript, Node.js, discord.js and FFmpeg.', 'Hecho con JavaScript, Node.js, discord.js y FFmpeg.'],

  // ---------- contato ----------
  ['Prefere conversar? O Discord é o jeito mais rápido. Para propostas, use o email.', 'Rather chat? Discord is the fastest way. For proposals, use email.', '¿Prefieres conversar? Discord es la forma más rápida. Para propuestas, usa el email.'],
  ['Forma de contato', 'Contact method', 'Forma de contacto'],
  ['Meu usuário', 'My username', 'Mi usuario'],
  ['Copiar', 'Copy', 'Copiar'],
  ['Servidor principal, para falar comigo', 'Main server, to talk to me', 'Servidor principal, para hablar conmigo'],
  ['Servidor do meu jogo no Roblox', 'My Roblox game’s server', 'Servidor de mi juego en Roblox'],
  ['Para quem desenvolve no Roblox Studio', 'For Roblox Studio developers', 'Para quienes desarrollan en Roblox Studio'],
  ['audio makers do Roblox', 'Roblox audio makers', 'audio makers de Roblox'],
  ['O formulário abre o seu app de email com a mensagem pronta. Nada é enviado por este site.', 'The form opens your email app with the message ready. Nothing is sent by this site.', 'El formulario abre tu app de email con el mensaje listo. Este sitio no envía nada.'],
  ['Seu nome ou nick', 'Your name or nickname', 'Tu nombre o nick'],
  ['Assunto', 'Subject', 'Asunto'],
  ['Proposta de trabalho', 'Job proposal', 'Propuesta de trabajo'],
  ['Comissão (mapa, sistema ou modelo)', 'Commission (map, system or model)', 'Encargo (mapa, sistema o modelo)'],
  ['Bot para Discord', 'Discord bot', 'Bot para Discord'],
  ['Parceria', 'Partnership', 'Colaboración'],
  ['Outro assunto', 'Something else', 'Otro asunto'],
  ['Mensagem', 'Message', 'Mensaje'],
  ['Abrir no email ↗', 'Open in email ↗', 'Abrir en el email ↗'],
  ['Para:', 'To:', 'Para:'],
  ['Copiar email', 'Copy email', 'Copiar email'],

  // ---------- textos usados pelo script.js ----------
  ['SKIDZZ — desenvolvedor no Roblox Studio, modelagem 3D e bots para Discord.', 'SKIDZZ — Roblox Studio developer, 3D modeling and Discord bots.', 'SKIDZZ — desarrollador en Roblox Studio, modelado 3D y bots para Discord.'],
  ['✓ Copiado:', '✓ Copied:', '✓ Copiado:'],
  ['Copie à mão:', 'Copy it by hand:', 'Cópialo a mano:'],
  ['Preencha o seu nome e a mensagem.', 'Fill in your name and message.', 'Completa tu nombre y el mensaje.'],
  ['Abrindo o seu app de email…', 'Opening your email app…', 'Abriendo tu app de email…'],
];

(function () {
  const LANGS = ['pt', 'en', 'es'];
  const HTML_LANG = { pt: 'pt-BR', en: 'en', es: 'es' };
  const norm = s => s.replace(/\s+/g, ' ').trim();
  const table = new Map(I18N_ROWS.map(([pt, en, es]) => [norm(pt), { pt, en, es }]));
  const ATTRS = ['alt', 'aria-label', 'title'];
  const originalText = new WeakMap();   // nó de texto → texto original em português
  const originalAttr = new WeakMap();   // elemento → { atributo: valor original }
  let current = 'pt';

  function t(pt, lang = current) {
    const row = table.get(norm(pt));
    return row && lang !== 'pt' ? row[lang] : pt;
  }

  function translateText(node, lang) {
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    const pt = originalText.get(node);
    const key = norm(pt);
    if (!key) return;
    const row = table.get(key);
    if (!row) return;
    // mantém os espaços em volta do texto, que separam palavras de <b>, <code> etc.
    const lead = pt.match(/^\s*/)[0];
    const trail = pt.match(/\s*$/)[0];
    const value = lang === 'pt' ? pt : lead + row[lang].trim() + trail;
    if (node.nodeValue !== value) node.nodeValue = value;
  }

  function translateAttrs(el, lang) {
    let saved = originalAttr.get(el);
    for (const name of ATTRS) {
      if (!el.hasAttribute(name)) continue;
      if (!saved) { saved = {}; originalAttr.set(el, saved); }
      if (!(name in saved)) saved[name] = el.getAttribute(name);
      el.setAttribute(name, t(saved[name], lang));
    }
  }

  function apply(lang) {
    if (!LANGS.includes(lang)) lang = 'pt';
    current = lang;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.parentElement.closest('script, style, [data-no-i18n]') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    for (let n = walker.nextNode(); n; n = walker.nextNode()) translateText(n, lang);
    document.querySelectorAll('[alt], [aria-label], [title]').forEach(el => translateAttrs(el, lang));

    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      if (!meta.dataset.pt) meta.dataset.pt = meta.content;
      meta.content = t(meta.dataset.pt, lang);
    }
    document.documentElement.lang = HTML_LANG[lang];
    document.querySelectorAll('[data-lang-pick]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.langPick === lang)));
    document.documentElement.classList.remove('i18n-pending');
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  function pick(lang) {
    try { localStorage.setItem('skidzz-lang', lang); } catch (e) { /* só nesta visita */ }
    apply(lang);
  }

  window.i18n = { t: s => t(s), apply, get lang() { return current; } };

  document.querySelectorAll('[data-lang-pick]').forEach(b => b.addEventListener('click', () => pick(b.dataset.langPick)));
  apply(document.documentElement.dataset.lang || 'pt');
})();
