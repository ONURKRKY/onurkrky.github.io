#!/usr/bin/env python3
"""Generate localized Tilt Maze pages from each language's existing stack-tower page template."""
import json
import os
import re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
DOMAIN = "https://darkrockstudio.net"
LANGS = ["tr", "en", "es", "de", "pt", "ar", "fr", "ja", "ru"]
OG_IMG = DOMAIN + "/assets/images/tools/tilt_maze.webp"


def base_path(lang):
    if lang == "tr":
        return "araclar/kule-dizme.html"
    if lang == "en":
        return "en/tools/stack-tower.html"
    return f"{lang}/stack-tower.html"


def new_path(lang):
    if lang == "tr":
        return "araclar/egim-labirenti.html"
    if lang == "en":
        return "en/tools/tilt-maze.html"
    return f"{lang}/tilt-maze.html"


def game_url(lang, tr_slug, other_slug):
    if lang == "tr":
        return f"/araclar/{tr_slug}.html"
    if lang == "en":
        return f"/en/tools/{other_slug}.html"
    return f"/{lang}/{other_slug}.html"


C = {}

C["en"] = dict(
    name="Tilt Maze",
    t="Play Tilt Maze Online — Free Slide Puzzle Game | Darkrock Studio",
    d="Tilt the board and slide the ball until it hits a wall — drop it into the hole in the fewest moves. Free tilt maze puzzle with endless levels, hints and 3-star ratings. No download.",
    eyebrow="SLIDE PUZZLE",
    h1="Tilt Maze",
    lead="Swipe to tilt the board — the ball keeps sliding until it crashes into a wall. Plan your route and drop it into the hole in as few moves as possible.",
    lvl="Level", mv="Moves", par="Par", st="Stars",
    undo="Undo", restart="Restart", hint="Hint",
    ctl="Arrow Keys / WASD or Touch Swipe:",
    ov_next="Next Level →", ov_replay="Replay",
    prev="Previous level", nxt="Next level",
    howto="🧭 How to Play in 3 Steps", meta="👆 Swipe / Arrow Keys • ♾️ Endless Levels",
    s=[("🧊", "Tilt & Slide", "Swipe or press an arrow key. The ball never stops halfway — it glides until a wall blocks it."),
       ("🕳️", "Drop Into the Hole", "Roll over the golden-ringed hole and the ball falls in. Use walls as brakes to line up your shot."),
       ("⭐", "Beat the Par", "Every level is solved by our engine. Match the par for 3 stars; hints cap you at 2.")],
    h2="Pure Slide Logic, Endless Levels",
    p1="<strong>Tilt Maze</strong> is a classic <strong>slide-until-you-stop</strong> logic puzzle: every move sends the ball flying in a straight line, so each wall becomes a brake you must plan around. Levels are generated procedurally and every one is verified by a breadth-first solver, so it is always solvable and always has a true minimum move count.",
    mh="Key Features",
    m=["<strong>🎯 Verified Par:</strong> each level's shortest solution is computed by the game — chase 3 stars by matching it.",
       "<strong>💡 Smart Hints:</strong> stuck? Reveal the next best tilt from wherever the ball currently rests.",
       "<strong>↩️ Free Undo:</strong> experiment without fear — rewind any move, no timers and no lives."],
    th="Tips for Harder Levels",
    tp="Work backwards: look at the hole and ask which wall could stop the ball in line with it. Then find a path that leaves the ball on that lane. Walls next to the hole are your friends.",
    fh="FAQ",
    faq=[("Are all levels solvable?", "Yes. Every level is checked by a solver before you see it, so a valid route always exists."),
         ("Is my progress saved?", "Yes, your current level and stars are stored locally on your device.")],
    cta_h="Try More Logic Puzzles", cta_p="Enjoyed Tilt Maze? Merge tiles in 2048 or sweep the board in Minesweeper!",
    a1="2048", a2="Minesweeper",
)

C["tr"] = dict(
    name="Eğim Labirenti",
    t="Eğim Labirenti Oyna — Ücretsiz Kaydırmalı Zeka Oyunu (Tilt Maze) | Darkrock Studio",
    d="Tahtayı eğ, top bir duvara çarpana kadar kaysın — en az hamlede deliğe düşür. Sınırsız seviye, ipucu ve 3 yıldız sistemiyle ücretsiz tilt maze bulmacası. İndirme yok.",
    eyebrow="KAYDIRMALI BULMACA",
    h1="Eğim Labirenti",
    lead="Tahtayı eğmek için kaydır — top bir duvara çarpana kadar durmadan kayar. Rotanı planla ve topu en az hamlede deliğe düşür.",
    lvl="Seviye", mv="Hamle", par="Par", st="Yıldız",
    undo="Geri Al", restart="Yeniden", hint="İpucu",
    ctl="Yön Tuşları / WASD veya Kaydırma:",
    ov_next="Sonraki Seviye →", ov_replay="Tekrar Oyna",
    prev="Önceki seviye", nxt="Sonraki seviye",
    howto="🧭 3 Adımda Nasıl Oynanır?", meta="👆 Kaydır / Yön Tuşları • ♾️ Sınırsız Seviye",
    s=[("🧊", "Eğ ve Kaydır", "Parmağını kaydır veya yön tuşuna bas. Top yarı yolda durmaz — bir duvar çıkana kadar kayar."),
       ("🕳️", "Deliğe Düşür", "Altın halkalı deliğin üzerinden geçen top içine düşer. Duvarları fren gibi kullanarak hizala."),
       ("⭐", "Par'ı Yakala", "Her seviye oyun motoru tarafından çözülür. Par'a eşitsen 3 yıldız; ipucu kullanırsan en çok 2.")],
    h2="Saf Kaydırma Mantığı, Sınırsız Seviye",
    p1="<strong>Eğim Labirenti</strong> klasik bir <strong>durana kadar kay</strong> mantık bulmacasıdır: her hamle topu düz bir çizgide fırlatır, bu yüzden her duvar planlamanız gereken bir frene dönüşür. Seviyeler otomatik üretilir ve her biri bir çözücüyle doğrulanır; yani her zaman çözülebilir ve gerçek bir en az hamle sayısı vardır.",
    mh="Öne Çıkan Özellikler",
    m=["<strong>🎯 Doğrulanmış Par:</strong> her seviyenin en kısa çözümü oyun tarafından hesaplanır — eşleştirerek 3 yıldız kazan.",
       "<strong>💡 Akıllı İpucu:</strong> takıldın mı? Topun o an durduğu yerden en iyi sonraki eğimi göster.",
       "<strong>↩️ Sınırsız Geri Al:</strong> korkmadan dene — süre ve can yok, istediğin hamleyi geri al."],
    th="Zor Seviyeler İçin İpuçları",
    tp="Tersten düşün: deliğe bak ve topu onunla aynı hatta hangi duvarın durdurabileceğini sor. Sonra topu o hatta bırakacak bir yol bul. Deliğin yanındaki duvarlar dostundur.",
    fh="SSS",
    faq=[("Tüm seviyeler çözülebilir mi?", "Evet. Her seviye, karşına çıkmadan önce bir çözücü tarafından kontrol edilir; geçerli bir rota her zaman vardır."),
         ("İlerlemem kaydediliyor mu?", "Evet, mevcut seviyen ve yıldızların cihazında yerel olarak saklanır.")],
    cta_h="Daha Fazla Mantık Bulmacası", cta_p="Eğim Labirenti'ni sevdiysen 2048'de taşları birleştir veya Mayın Tarlası'nda şansını dene!",
    a1="2048", a2="Mayın Tarlası",
)

C["es"] = dict(
    name="Laberinto Inclinable",
    t="Tilt Maze Online — Laberinto de Deslizamiento Gratis | Darkrock Studio",
    d="Inclina el tablero y desliza la bola hasta que choque con una pared: métela en el agujero con el menor número de movimientos. Puzle gratis con niveles infinitos, pistas y 3 estrellas.",
    eyebrow="PUZLE DE DESLIZAMIENTO",
    h1="Laberinto Inclinable (Tilt Maze)",
    lead="Desliza para inclinar el tablero: la bola sigue rodando hasta chocar con una pared. Planifica la ruta y mételá en el agujero con los menos movimientos posibles.".replace("mételá", "métela"),
    lvl="Nivel", mv="Movim.", par="Par", st="Estrellas",
    undo="Deshacer", restart="Reiniciar", hint="Pista",
    ctl="Flechas / WASD o deslizar con el dedo:",
    ov_next="Siguiente nivel →", ov_replay="Repetir",
    prev="Nivel anterior", nxt="Nivel siguiente",
    howto="🧭 Cómo jugar en 3 pasos", meta="👆 Deslizar / Flechas • ♾️ Niveles infinitos",
    s=[("🧊", "Inclina y desliza", "Desliza el dedo o pulsa una flecha. La bola no se detiene a medias: avanza hasta que una pared la frena."),
       ("🕳️", "Cae en el agujero", "Si la bola pasa por el agujero de aro dorado, cae dentro. Usa las paredes como frenos para alinearla."),
       ("⭐", "Iguala el par", "Cada nivel lo resuelve el motor. Iguala el par para 3 estrellas; con pistas, máximo 2.")],
    h2="Lógica pura de deslizamiento, niveles infinitos",
    p1="<strong>Tilt Maze</strong> es un clásico puzle de lógica de <strong>deslizar hasta chocar</strong>: cada movimiento lanza la bola en línea recta, así que cada pared es un freno que debes planificar. Los niveles se generan automáticamente y un solucionador los verifica, por lo que siempre tienen solución y un mínimo real de movimientos.",
    mh="Características clave",
    m=["<strong>🎯 Par verificado:</strong> el juego calcula la solución más corta de cada nivel; igualala para lograr 3 estrellas.".replace("igualala", "igualarla"),
       "<strong>💡 Pistas inteligentes:</strong> ¿atascado? Muestra la mejor inclinación desde donde está la bola.",
       "<strong>↩️ Deshacer libre:</strong> experimenta sin miedo: sin tiempo ni vidas, retrocede cualquier movimiento."],
    th="Consejos para niveles difíciles",
    tp="Piensa al revés: mira el agujero y pregunta qué pared podría detener la bola en su misma línea. Después busca una ruta que la deje en ese carril. Las paredes junto al agujero son tus aliadas.",
    fh="Preguntas frecuentes",
    faq=[("¿Todos los niveles tienen solución?", "Sí. Un solucionador revisa cada nivel antes de mostrártelo, así que siempre existe una ruta válida."),
         ("¿Se guarda mi progreso?", "Sí, tu nivel actual y tus estrellas se guardan localmente en tu dispositivo.")],
    cta_h="Más puzles de lógica", cta_p="¿Te gustó Tilt Maze? ¡Combina fichas en 2048 o despeja el tablero en Buscaminas!",
    a1="2048", a2="Buscaminas",
)

C["de"] = dict(
    name="Kipp-Labyrinth",
    t="Tilt Maze online spielen — Kostenloses Rutsch-Rätsel | Darkrock Studio",
    d="Kippe das Brett und lass die Kugel rutschen, bis sie an eine Wand stößt — versenke sie mit möglichst wenigen Zügen im Loch. Kostenloses Tilt-Maze-Rätsel mit endlosen Levels, Hinweisen und 3 Sternen.",
    eyebrow="RUTSCH-RÄTSEL",
    h1="Kipp-Labyrinth (Tilt Maze)",
    lead="Wische, um das Brett zu kippen — die Kugel rollt, bis sie gegen eine Wand prallt. Plane deine Route und versenke sie mit möglichst wenigen Zügen im Loch.",
    lvl="Level", mv="Züge", par="Par", st="Sterne",
    undo="Zurück", restart="Neustart", hint="Hinweis",
    ctl="Pfeiltasten / WASD oder Wischen:",
    ov_next="Nächstes Level →", ov_replay="Nochmal",
    prev="Vorheriges Level", nxt="Nächstes Level",
    howto="🧭 So spielst du in 3 Schritten", meta="👆 Wischen / Pfeiltasten • ♾️ Endlose Levels",
    s=[("🧊", "Kippen & Rutschen", "Wische oder drücke eine Pfeiltaste. Die Kugel hält nie auf halbem Weg — sie gleitet, bis eine Wand sie stoppt."),
       ("🕳️", "Ins Loch fallen", "Rollt die Kugel über das Loch mit goldenem Ring, fällt sie hinein. Nutze Wände als Bremsen."),
       ("⭐", "Par erreichen", "Jedes Level wird von der Engine gelöst. Par = 3 Sterne; mit Hinweis maximal 2.")],
    h2="Reine Rutsch-Logik, endlose Levels",
    p1="<strong>Tilt Maze</strong> ist ein klassisches <strong>Rutsch-bis-zum-Anschlag</strong>-Logikrätsel: Jeder Zug schickt die Kugel geradeaus, daher wird jede Wand zur Bremse, die du einplanen musst. Die Levels werden automatisch erzeugt und von einem Löser geprüft — sie sind immer lösbar und haben eine echte Mindestzugzahl.",
    mh="Wichtige Funktionen",
    m=["<strong>🎯 Geprüftes Par:</strong> Das Spiel berechnet die kürzeste Lösung jedes Levels — erreiche sie für 3 Sterne.",
       "<strong>💡 Clevere Hinweise:</strong> Festgefahren? Zeigt die beste nächste Neigung von der aktuellen Position.",
       "<strong>↩️ Freies Zurück:</strong> Probiere ohne Angst — ohne Zeitdruck und ohne Leben."],
    th="Tipps für schwere Levels",
    tp="Denke rückwärts: Schau auf das Loch und frage dich, welche Wand die Kugel in dieser Linie stoppen könnte. Suche dann einen Weg, der die Kugel auf diese Bahn bringt. Wände neben dem Loch sind deine Freunde.",
    fh="FAQ",
    faq=[("Sind alle Levels lösbar?", "Ja. Jedes Level wird vor der Anzeige von einem Löser geprüft, sodass immer ein gültiger Weg existiert."),
         ("Wird mein Fortschritt gespeichert?", "Ja, dein aktuelles Level und deine Sterne werden lokal auf deinem Gerät gespeichert.")],
    cta_h="Mehr Logikrätsel", cta_p="Tilt Maze gefällt dir? Verschmelze Kacheln in 2048 oder räume das Feld in Minesweeper!",
    a1="2048", a2="Minesweeper",
)

C["pt"] = dict(
    name="Labirinto Deslizante",
    t="Tilt Maze Online — Quebra-Cabeça de Deslizar Grátis | Darkrock Studio",
    d="Incline o tabuleiro e deslize a bola até bater numa parede — coloque-a no buraco com o mínimo de movimentos. Quebra-cabeça grátis com níveis infinitos, dicas e 3 estrelas.",
    eyebrow="QUEBRA-CABEÇA DE DESLIZAR",
    h1="Labirinto Deslizante (Tilt Maze)",
    lead="Deslize para inclinar o tabuleiro — a bola continua rolando até bater numa parede. Planeje a rota e coloque-a no buraco com o menor número de movimentos.",
    lvl="Nível", mv="Movim.", par="Par", st="Estrelas",
    undo="Desfazer", restart="Reiniciar", hint="Dica",
    ctl="Setas / WASD ou deslizar o dedo:",
    ov_next="Próximo nível →", ov_replay="Repetir",
    prev="Nível anterior", nxt="Próximo nível",
    howto="🧭 Como jogar em 3 passos", meta="👆 Deslizar / Setas • ♾️ Níveis infinitos",
    s=[("🧊", "Incline e deslize", "Deslize o dedo ou aperte uma seta. A bola não para no meio do caminho — ela desliza até uma parede bloqueá-la."),
       ("🕳️", "Caia no buraco", "Se a bola passar pelo buraco de aro dourado, ela cai. Use as paredes como freios para alinhar."),
       ("⭐", "Atinja o par", "Cada nível é resolvido pelo motor. Iguale o par para 3 estrelas; com dica, no máximo 2.")],
    h2="Lógica pura de deslizamento, níveis infinitos",
    p1="<strong>Tilt Maze</strong> é um clássico quebra-cabeça de lógica de <strong>deslizar até parar</strong>: cada movimento lança a bola em linha reta, então cada parede vira um freio que você precisa planejar. Os níveis são gerados automaticamente e verificados por um solucionador, por isso sempre têm solução e um mínimo real de movimentos.",
    mh="Principais recursos",
    m=["<strong>🎯 Par verificado:</strong> o jogo calcula a solução mais curta de cada nível — iguale-a para ganhar 3 estrelas.",
       "<strong>💡 Dicas inteligentes:</strong> travou? Mostre a melhor inclinação a partir de onde a bola está.",
       "<strong>↩️ Desfazer livre:</strong> experimente sem medo — sem tempo e sem vidas."],
    th="Dicas para níveis difíceis",
    tp="Pense ao contrário: olhe o buraco e pergunte qual parede poderia parar a bola na mesma linha. Depois encontre um caminho que deixe a bola nessa faixa. Paredes ao lado do buraco são suas aliadas.",
    fh="Perguntas frequentes",
    faq=[("Todos os níveis têm solução?", "Sim. Um solucionador verifica cada nível antes de ele aparecer, então sempre existe uma rota válida."),
         ("Meu progresso é salvo?", "Sim, seu nível atual e suas estrelas ficam salvos localmente no dispositivo.")],
    cta_h="Mais quebra-cabeças de lógica", cta_p="Gostou do Tilt Maze? Combine peças no 2048 ou limpe o campo no Campo Minado!",
    a1="2048", a2="Campo Minado",
)

C["ar"] = dict(
    name="متاهة الانزلاق",
    t="العب متاهة الانزلاق (Tilt Maze) أونلاين — لغز مجاني | Darkrock Studio",
    d="أمِل اللوحة ودَع الكرة تنزلق حتى تصطدم بجدار، ثم أسقطها في الحفرة بأقل عدد من الحركات. لغز مجاني بمستويات لا نهائية وتلميحات وتقييم حتى 3 نجوم.",
    eyebrow="لغز الانزلاق",
    h1="متاهة الانزلاق (Tilt Maze)",
    lead="اسحب لإمالة اللوحة — تستمر الكرة بالانزلاق حتى تصطدم بجدار. خطّط لمسارك وأسقطها في الحفرة بأقل عدد ممكن من الحركات.",
    lvl="المستوى", mv="الحركات", par="الأمثل", st="النجوم",
    undo="تراجع", restart="إعادة", hint="تلميح",
    ctl="مفاتيح الأسهم / WASD أو السحب بالإصبع:",
    ov_next="المستوى التالي ←", ov_replay="إعادة اللعب",
    prev="المستوى السابق", nxt="المستوى التالي",
    howto="🧭 طريقة اللعب في 3 خطوات", meta="👆 اسحب / الأسهم • ♾️ مستويات لا نهائية",
    s=[("🧊", "أمِل وانزلق", "اسحب بإصبعك أو اضغط سهماً. لا تتوقف الكرة في منتصف الطريق — تنزلق حتى يوقفها جدار."),
       ("🕳️", "اسقط في الحفرة", "إذا مرّت الكرة فوق الحفرة ذات الحلقة الذهبية سقطت فيها. استخدم الجدران كمكابح."),
       ("⭐", "حقّق الحد الأمثل", "يحلّ المحرك كل مستوى. طابق الحد الأمثل لتنال 3 نجوم، ومع التلميح نجمتان كحد أقصى.")],
    h2="منطق انزلاق خالص ومستويات لا نهائية",
    p1="<strong>متاهة الانزلاق</strong> لغز منطقي كلاسيكي من نوع <strong>انزلق حتى تتوقف</strong>: كل حركة تُطلق الكرة في خط مستقيم، فيصبح كل جدار مكبحاً عليك التخطيط له. تُولَّد المستويات تلقائياً ويتحقق منها حلّال، لذا فهي قابلة للحل دائماً ولها حد أدنى حقيقي للحركات.",
    mh="أبرز الميزات",
    m=["<strong>🎯 حد أمثل موثّق:</strong> تحسب اللعبة أقصر حل لكل مستوى — طابقه لتنال 3 نجوم.",
       "<strong>💡 تلميحات ذكية:</strong> عالق؟ اعرض أفضل إمالة تالية من موضع الكرة الحالي.",
       "<strong>↩️ تراجع مجاني:</strong> جرّب بلا خوف — بلا مؤقت وبلا أرواح."],
    th="نصائح للمستويات الصعبة",
    tp="فكّر بالعكس: انظر إلى الحفرة واسأل أي جدار يمكنه إيقاف الكرة على خطها. ثم ابحث عن مسار يتركها في ذلك الخط. الجدران المجاورة للحفرة حليفتك.",
    fh="الأسئلة الشائعة",
    faq=[("هل جميع المستويات قابلة للحل؟", "نعم. يتحقق حلّال من كل مستوى قبل ظهوره، لذا يوجد دائماً مسار صالح."),
         ("هل يُحفظ تقدّمي؟", "نعم، يُخزَّن مستواك الحالي ونجومك محلياً على جهازك.")],
    cta_h="المزيد من ألغاز المنطق", cta_p="أعجبتك متاهة الانزلاق؟ ادمج البلاطات في 2048 أو امسح الحقل في كاسحة الألغام!",
    a1="2048", a2="كاسحة الألغام",
)

C["fr"] = dict(
    name="Labyrinthe Glissant",
    t="Jouer à Tilt Maze en ligne — Puzzle de glisse gratuit | Darkrock Studio",
    d="Inclinez le plateau et faites glisser la bille jusqu'au mur — faites-la tomber dans le trou en un minimum de coups. Puzzle gratuit : niveaux infinis, indices et 3 étoiles. Sans téléchargement.",
    eyebrow="PUZZLE DE GLISSE",
    h1="Labyrinthe Glissant (Tilt Maze)",
    lead="Balayez pour incliner le plateau — la bille glisse jusqu'à heurter un mur. Planifiez votre trajet et faites-la tomber dans le trou en un minimum de coups.",
    lvl="Niveau", mv="Coups", par="Par", st="Étoiles",
    undo="Annuler", restart="Recommencer", hint="Indice",
    ctl="Flèches / WASD ou glissement du doigt :",
    ov_next="Niveau suivant →", ov_replay="Rejouer",
    prev="Niveau précédent", nxt="Niveau suivant",
    howto="🧭 Comment jouer en 3 étapes", meta="👆 Glisser / Flèches • ♾️ Niveaux infinis",
    s=[("🧊", "Inclinez et glissez", "Balayez ou appuyez sur une flèche. La bille ne s'arrête jamais à mi-chemin : elle glisse jusqu'à ce qu'un mur la bloque."),
       ("🕳️", "Tombez dans le trou", "Si la bille passe sur le trou cerclé d'or, elle y tombe. Servez-vous des murs comme freins."),
       ("⭐", "Atteignez le par", "Chaque niveau est résolu par le moteur. Égalez le par pour 3 étoiles ; avec indice, 2 maximum.")],
    h2="Pure logique de glisse, niveaux infinis",
    p1="<strong>Tilt Maze</strong> est un puzzle de logique classique de type <strong>glisse jusqu'à l'arrêt</strong> : chaque coup lance la bille en ligne droite, chaque mur devient donc un frein à anticiper. Les niveaux sont générés automatiquement et validés par un solveur : ils sont toujours résolubles et ont un vrai minimum de coups.",
    mh="Points forts",
    m=["<strong>🎯 Par vérifié :</strong> le jeu calcule la solution la plus courte de chaque niveau — égalez-la pour 3 étoiles.",
       "<strong>💡 Indices intelligents :</strong> bloqué ? Affichez la meilleure inclinaison depuis la position actuelle.",
       "<strong>↩️ Annulation libre :</strong> testez sans crainte — ni chrono ni vies."],
    th="Astuces pour les niveaux difficiles",
    tp="Raisonnez à l'envers : regardez le trou et demandez-vous quel mur pourrait arrêter la bille sur sa ligne. Cherchez ensuite un trajet qui la place sur cette voie. Les murs voisins du trou sont vos alliés.",
    fh="FAQ",
    faq=[("Tous les niveaux sont-ils résolubles ?", "Oui. Un solveur vérifie chaque niveau avant qu'il n'apparaisse : un trajet valide existe toujours."),
         ("Ma progression est-elle sauvegardée ?", "Oui, votre niveau actuel et vos étoiles sont enregistrés localement sur votre appareil.")],
    cta_h="Plus de puzzles de logique", cta_p="Vous avez aimé Tilt Maze ? Fusionnez des tuiles dans 2048 ou déminez le plateau !",
    a1="2048", a2="Démineur",
)

C["ja"] = dict(
    name="チルトメイズ",
    t="チルトメイズを無料でオンラインプレイ — スライドパズル | Darkrock Studio",
    d="ボードを傾けてボールを壁に当たるまで滑らせ、最少手数で穴に落とそう。無限のレベル、ヒント、3つ星評価つきの無料パズル。ダウンロード不要。",
    eyebrow="スライドパズル",
    h1="チルトメイズ（Tilt Maze）",
    lead="スワイプでボードを傾けると、ボールは壁にぶつかるまで滑り続けます。ルートを考えて、できるだけ少ない手数で穴に落としましょう。",
    lvl="レベル", mv="手数", par="パー", st="星",
    undo="元に戻す", restart="リスタート", hint="ヒント",
    ctl="矢印キー / WASD またはスワイプ：",
    ov_next="次のレベル →", ov_replay="もう一度",
    prev="前のレベル", nxt="次のレベル",
    howto="🧭 3ステップの遊び方", meta="👆 スワイプ / 矢印キー • ♾️ 無限レベル",
    s=[("🧊", "傾けて滑らせる", "スワイプまたは矢印キーで操作。ボールは途中で止まらず、壁に当たるまで滑ります。"),
       ("🕳️", "穴に落とす", "金色のリングの穴の上を通るとボールが落ちます。壁をブレーキに使って位置を合わせましょう。"),
       ("⭐", "パーを目指す", "全レベルはエンジンが解いています。パーと同じ手数で星3つ、ヒント使用は最大星2つ。")],
    h2="純粋なスライドロジックと無限のレベル",
    p1="<strong>チルトメイズ</strong>は、止まるまで滑る<strong>スライド系ロジックパズル</strong>の定番です。1手ごとにボールが一直線に飛ぶため、すべての壁が計画すべきブレーキになります。レベルは自動生成され、ソルバーで検証済みなので、必ず解けて真の最少手数があります。",
    mh="主な特徴",
    m=["<strong>🎯 検証済みパー：</strong>各レベルの最短解をゲームが計算。一致させて星3つを狙おう。",
       "<strong>💡 スマートヒント：</strong>行き詰まったら、今の位置からの最善の傾きを表示。",
       "<strong>↩️ 無制限の取り消し：</strong>時間制限もライフもなし。気軽に試せます。"],
    th="難しいレベルのコツ",
    tp="逆向きに考えましょう。穴を見て、同じ列でボールを止められる壁を探し、そのライン上にボールを置くルートを見つけます。穴の隣の壁は味方です。",
    fh="よくある質問",
    faq=[("すべてのレベルは解けますか？", "はい。表示前にソルバーが検証するため、必ず有効なルートが存在します。"),
         ("進行状況は保存されますか？", "はい、現在のレベルと星はお使いの端末に保存されます。")],
    cta_h="ほかのロジックパズル", cta_p="チルトメイズが気に入ったら、2048でタイルを合体、マインスイーパーで盤面を攻略！",
    a1="2048", a2="マインスイーパー",
)

C["ru"] = dict(
    name="Лабиринт-скольжение",
    t="Tilt Maze онлайн — бесплатная головоломка со скольжением | Darkrock Studio",
    d="Наклоняйте поле, и шарик скользит до стены — загоните его в лунку за минимум ходов. Бесплатная головоломка: бесконечные уровни, подсказки и оценка до 3 звёзд.",
    eyebrow="ГОЛОВОЛОМКА СО СКОЛЬЖЕНИЕМ",
    h1="Лабиринт-скольжение (Tilt Maze)",
    lead="Свайпайте, чтобы наклонить поле — шарик скользит, пока не упрётся в стену. Продумайте маршрут и загоните его в лунку за минимум ходов.",
    lvl="Уровень", mv="Ходы", par="Пар", st="Звёзды",
    undo="Отмена", restart="Заново", hint="Подсказка",
    ctl="Стрелки / WASD или свайп:",
    ov_next="Следующий уровень →", ov_replay="Ещё раз",
    prev="Предыдущий уровень", nxt="Следующий уровень",
    howto="🧭 Как играть: 3 шага", meta="👆 Свайп / Стрелки • ♾️ Бесконечные уровни",
    s=[("🧊", "Наклон и скольжение", "Свайпните или нажмите стрелку. Шарик не остановится на полпути — он скользит, пока не упрётся в стену."),
       ("🕳️", "Попадите в лунку", "Если шарик проедет по лунке с золотым ободком, он упадёт. Используйте стены как тормоза."),
       ("⭐", "Достигните пара", "Каждый уровень решает движок. Равный пар — 3 звезды; с подсказкой — максимум 2.")],
    h2="Чистая логика скольжения, бесконечные уровни",
    p1="<strong>Tilt Maze</strong> — классическая логическая головоломка <strong>«скользи до упора»</strong>: каждый ход отправляет шарик по прямой, поэтому каждая стена становится тормозом, который нужно учитывать. Уровни создаются автоматически и проверяются решателем: они всегда разрешимы и имеют настоящий минимум ходов.",
    mh="Ключевые возможности",
    m=["<strong>🎯 Проверенный пар:</strong> игра считает кратчайшее решение каждого уровня — повторите его ради 3 звёзд.",
       "<strong>💡 Умные подсказки:</strong> застряли? Покажем лучший следующий наклон из текущей позиции.",
       "<strong>↩️ Свободная отмена:</strong> экспериментируйте без страха — без таймера и жизней."],
    th="Советы для сложных уровней",
    tp="Думайте с конца: посмотрите на лунку и спросите, какая стена может остановить шарик на её линии. Затем найдите путь, оставляющий шарик на этой линии. Стены рядом с лункой — ваши друзья.",
    fh="Вопросы и ответы",
    faq=[("Все ли уровни разрешимы?", "Да. Каждый уровень проверяется решателем до показа, так что допустимый маршрут всегда существует."),
         ("Сохраняется ли прогресс?", "Да, текущий уровень и звёзды хранятся локально на вашем устройстве.")],
    cta_h="Больше логических головоломок", cta_p="Понравился Tilt Maze? Объединяйте плитки в 2048 или разминируйте поле в Сапёре!",
    a1="2048", a2="Сапёр",
)

SVG = {
    "restart": '<svg class="dr-ico dr-ico-restart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    "undo": '<svg class="dr-ico dr-ico-undo" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
    "hint": '<svg class="dr-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z"/></svg>',
}


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


def build_main(lang, c, home_href, home_txt, cat_href, cat_txt):
    url = "/" + new_path(lang)
    faq_html = "".join(
        f'        <p><strong>{esc(q)}</strong> {esc(a)}</p>\n' for q, a in c["faq"]
    )
    cards = ""
    for i, (ico, ttl, desc) in enumerate(c["s"], 1):
        cards += f'''            <div class="howto-card">
              <div class="howto-card-top"><span class="howto-step-num">{i}</span><span class="howto-icon" aria-hidden="true">{ico}</span><span class="howto-title">{esc(ttl)}</span></div>
              <p class="howto-desc">{esc(desc)}</p>
            </div>
'''
    mech = "".join(f"          <li>{x}</li>\n" for x in c["m"])
    g1 = game_url(lang, "2048", "2048")
    g2 = game_url(lang, "mayin-tarlasi", "minesweeper")
    return f'''<main>
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="{home_href}">{home_txt}</a><span>›</span>
        <a href="{cat_href}">{cat_txt}</a><span>›</span>
        <span>{esc(c["name"])}</span>
      </nav>

      <header class="article-header" style="margin-bottom: 18px;">
        <div class="article-eyebrow">{esc(c["eyebrow"])}</div>
        <h1 class="font-cinzel">{esc(c["h1"])}</h1>
        <p class="article-lead">{esc(c["lead"])}</p>
      </header>

      <section class="tool-panel tm-shell" id="tmApp" data-lang="{lang}" aria-label="{esc(c["name"])}">
        <div class="tm-top">
          <div class="tm-stats">
            <div class="tm-stat-card"><div class="tm-stat-lbl">{esc(c["lvl"])}</div><div class="tm-stat-val" id="tmLevel">1</div></div>
            <div class="tm-stat-card"><div class="tm-stat-lbl">{esc(c["mv"])}</div><div class="tm-stat-val" id="tmMoves">0</div></div>
            <div class="tm-stat-card"><div class="tm-stat-lbl">{esc(c["par"])}</div><div class="tm-stat-val" id="tmPar">0</div></div>
            <div class="tm-stat-card"><div class="tm-stat-lbl">{esc(c["st"])}</div><div class="tm-stat-val" id="tmStars">0</div></div>
          </div>
          <div class="tm-levelnav" dir="ltr">
            <button type="button" class="pill-btn" id="tmPrev" onclick="tiltMaze.prev()" aria-label="{esc(c["prev"])}">‹</button>
            <button type="button" class="pill-btn" id="tmNext" onclick="tiltMaze.goNext()" aria-label="{esc(c["nxt"])}">›</button>
          </div>
        </div>

        <div class="tm-stage-wrap" dir="ltr">
          <div class="tm-board-frame" id="tmFrame">
            <canvas id="tmCanvas" aria-label="{esc(c["name"])}"></canvas>
            <div class="tm-overlay" id="tmOverlay">
              <div class="tm-ov-stars" id="tmOvStars"></div>
              <h2 class="font-cinzel" id="tmOvTitle"></h2>
              <p id="tmOvDesc"></p>
              <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
                <button type="button" class="btn-gold" onclick="tiltMaze.next()">{esc(c["ov_next"])}</button>
                <button type="button" class="btn-outline" onclick="tiltMaze.restart()">{esc(c["ov_replay"])}</button>
              </div>
            </div>
          </div>

          <div class="tm-controls">
            <div class="tm-controls-row">
              <button type="button" class="btn-gold" onclick="tiltMaze.restart()">{SVG["restart"]}<span>{esc(c["restart"])}</span></button>
              <button type="button" class="btn-outline" id="tmUndo" onclick="tiltMaze.undo()">{SVG["undo"]}<span>{esc(c["undo"])}</span></button>
              <button type="button" class="btn-outline" onclick="tiltMaze.hint()">{SVG["hint"]}<span>{esc(c["hint"])}</span></button>
            </div>
            <div class="tm-hint-line" dir="{'rtl' if lang == 'ar' else 'ltr'}">{esc(c["ctl"])}</div>
            <div class="tm-dpad">
              <div></div>
              <button type="button" class="tm-dir-btn" aria-label="Up" onclick="tiltMaze.move('up')">↑</button>
              <div></div>
              <button type="button" class="tm-dir-btn" aria-label="Left" onclick="tiltMaze.move('left')">←</button>
              <button type="button" class="tm-dir-btn" aria-label="Down" onclick="tiltMaze.move('down')">↓</button>
              <button type="button" class="tm-dir-btn" aria-label="Right" onclick="tiltMaze.move('right')">→</button>
            </div>
          </div>
        </div>
      </section>

      <article class="article-card" style="max-width: 900px;">
        <div class="howto-strip" id="rules">
          <div class="howto-head">
            <h2 class="howto-heading">{esc(c["howto"])}</h2>
            <span class="howto-meta">{esc(c["meta"])}</span>
          </div>
          <div class="howto-grid">
{cards}          </div>
        </div>

        <h2>{esc(c["h2"])}</h2>
        <p>{c["p1"]}</p>

        <h3>{esc(c["mh"])}</h3>
        <ul>
{mech}        </ul>

        <h3>{esc(c["th"])}</h3>
        <p>{esc(c["tp"])}</p>

        <h3>{esc(c["fh"])}</h3>
{faq_html}
        <div class="cta-game-box">
          <div class="cta-game-text">
            <h3>{esc(c["cta_h"])}</h3>
            <p>{esc(c["cta_p"])}</p>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <a href="{g1}" class="btn-gold">{esc(c["a1"])} →</a>
            <a href="{g2}" class="btn-outline">{esc(c["a2"])}</a>
          </div>
        </div>
      </article>
    </div>
  </main>'''


def build(lang):
    c = C[lang]
    src = open(os.path.join(ROOT, base_path(lang)), encoding="utf-8").read()
    old_paths = {"tr": "/araclar/kule-dizme.html", "en": "/en/tools/stack-tower.html"}
    old_self = old_paths.get(lang, f"/{lang}/stack-tower.html")
    new_self = "/" + new_path(lang)
    url_full = DOMAIN + new_self

    head_end = src.index("<footer")
    head_part, foot_part = src[:head_end], src[head_end:]

    # All stack-tower URL variants -> tilt URLs (head + header + language dropdown)
    variants = [("/araclar/kule-dizme.html", "/araclar/egim-labirenti.html"),
                ("/en/tools/stack-tower.html", "/en/tools/tilt-maze.html")]
    for l in LANGS:
        if l not in ("tr", "en"):
            variants.append((f"/{l}/stack-tower.html", f"/{l}/tilt-maze.html"))
    for a, b in variants:
        head_part = head_part.replace(a, b)

    # Extract breadcrumb + nav anchors before replacing <main>
    m_home = re.search(r'<nav class="breadcrumbs"[^>]*>\s*<a href="([^"]*)">([^<]*)</a>', head_part)
    home_href, home_txt = (m_home.group(1), m_home.group(2)) if m_home else ("/", "Home")
    m_cat = re.search(r'<a href="([^"]*#quick-puzzles)"[^>]*>([^<]*)</a>', head_part)
    cat_href, cat_txt = (m_cat.group(1), m_cat.group(2)) if m_cat else (home_href + "#quick-puzzles", "Puzzles")

    # Title / description / OG / Twitter
    head_part = re.sub(r"<title>.*?</title>", f"<title>{esc(c['t'])}</title>", head_part, count=1, flags=re.S)
    head_part = re.sub(r'(<meta name="description" content=")[^"]*(")', lambda m: m.group(1) + esc(c["d"]) + m.group(2), head_part, count=1)
    head_part = re.sub(r'(<meta property="og:title" content=")[^"]*(")', lambda m: m.group(1) + esc(c["t"]) + m.group(2), head_part, count=1)
    head_part = re.sub(r'(<meta property="og:description" content=")[^"]*(")', lambda m: m.group(1) + esc(c["d"]) + m.group(2), head_part, count=1)
    head_part = re.sub(r'(<meta property="og:image" content=")[^"]*(")', lambda m: m.group(1) + OG_IMG + m.group(2), head_part, count=1)
    head_part = re.sub(r'(<meta name="twitter:image" content=")[^"]*(")', lambda m: m.group(1) + OG_IMG + m.group(2), head_part, count=1)

    # CSS
    head_part = re.sub(r'/assets/css/stack-tower\.css\?v=\d+', '/assets/css/tilt-maze.css?v=1', head_part)
    head_part = re.sub(r'/assets/css/light-theme\.css\?v=\d+', '/assets/css/light-theme.css?v=24', head_part)

    # JSON-LD
    def ld_sub(m):
        body = m.group(1)
        try:
            data = json.loads(body)
        except Exception:
            return m.group(0)
        t = data.get("@type")
        if t == "WebApplication":
            data["name"] = c["name"]
            data["url"] = url_full
            data["description"] = c["d"]
        elif t == "BreadcrumbList":
            items = data["itemListElement"]
            if len(items) >= 3:
                items[1]["name"] = cat_txt
                items[1]["item"] = DOMAIN + cat_href
                items[2]["name"] = c["name"]
                items[2]["item"] = url_full
        elif t == "FAQPage":
            data["mainEntity"] = [
                {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in c["faq"]
            ]
        return '<script type="application/ld+json">\n  ' + json.dumps(data, ensure_ascii=False) + "\n  </script>"

    head_part = re.sub(r'<script type="application/ld\+json">\s*(.*?)\s*</script>', ld_sub, head_part, flags=re.S)

    # Replace <main>
    main_html = build_main(lang, c, home_href, home_txt, cat_href, cat_txt)
    head_part = re.sub(r"<main>.*?</main>", lambda m: main_html, head_part, count=1, flags=re.S)

    # Footer: add Tilt Maze link before Stack Tower; keep language links pointing to tilt page
    new_self_tilt = new_self

    def foot_sub(m):
        href, text = m.group(1), m.group(2)
        if re.search(r"\([A-Za-z]{2}\)", text):
            return f'<li><a href="{new_self_tilt if href == old_self else href}">{text}</a></li>'
        return f'<li><a href="{new_self_tilt}">{esc(c["name"])}</a></li>\n            <li><a href="{href}">{text}</a></li>'

    foot_part = re.sub(r'<li><a href="(%s)">([^<]*)</a></li>' % re.escape(old_self), foot_sub, foot_part)
    # Footer language switcher links to other languages' stack-tower pages
    for a, b in variants:
        foot_part = re.sub(r'(<a href=")%s(">[^<]*\([A-Za-z]{2}\)</a>)' % re.escape(a), lambda m, b=b: m.group(1) + b + m.group(2), foot_part)

    # Scripts
    foot_part = re.sub(r'\s*<script src="/assets/js/reflex-fx\.js[^"]*" defer></script>', "", foot_part)
    foot_part = re.sub(r'\s*<script src="/assets/js/challenge-share\.js[^"]*" defer></script>', "", foot_part)
    foot_part = re.sub(r'/assets/js/stack-tower\.js\?v=\d+', '/assets/js/tilt-maze.js?v=1', foot_part)

    out = head_part + foot_part
    out_path = os.path.join(ROOT, new_path(lang))
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(out)
    return out_path, old_self, new_self


if __name__ == "__main__":
    for lg in LANGS:
        p, _, _ = build(lg)
        print("wrote", os.path.relpath(p, ROOT))
