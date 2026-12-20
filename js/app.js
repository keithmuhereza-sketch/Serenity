/* ================================================================
   SERENITY — a safe space app
   Splash • Onboarding • PIN security • Sage (AI companion) •
   Exercise plans • World music library • Journal • Reminders •
   Reviews • Multi-language • Notifications
   ================================================================ */
"use strict";

/* ============================ 1. I18N ============================ */
const I18N = {
  en: {
    goodMorning:"Good morning", goodAfternoon:"Good afternoon", goodEvening:"Good evening",
    lockTitle:"Welcome back", lockSub:"Enter your PIN to unlock your safe space", forgotPin:"Forgot PIN?",
    affLabel:"✨ Today's affirmation", moodQ:"How are you feeling right now?",
    tTalk:"Talk to<br>Sage", tMove:"Move<br>your body", tListen:"Soothing<br>sounds",
    tWrite:"Empty your<br>mind", tBreathe:"Breathe<br>with me", tRemind:"Daily<br>reminders",
    todayTitle:"Today for you", upNext:"Up next ⏰", manage:"Manage",
    sageName:"Sage — your wise friend", sageStatus:"here to listen, always", chatPh:"Say anything… I'm listening",
    wellTitle:"Move & Breathe", weekPlan:"Your 7-day plan", plansTitle:"Gentle workout library",
    breatheCta:"Feeling overwhelmed?", startBreath:"Start 1-minute breathing",
    musicTitle:"Soothing Library", calmSounds:"Calm sounds 🌧️",
    calmSoundsSub:"Instantly playable — no downloads, no data needed.",
    artistTitle:"Artists for a calm soul 🌍", tabAll:"All", tabFav:"❤️ My favourites",
    journalTitle:"Free Expression",
    journalHint:"This page is yours. No rules, no judgement — write whatever your heart holds. 🕊️",
    jTitlePh:"Give it a title (optional)", jTextPh:"Dear journal…", jSave:"Save privately 🗝️", jYour:"Your entries",
    moreTitle:"Care & Community", remTitle:"Daily reminders ⏰",
    remSub:"Serenity will gently nudge you with notifications while the app is open.",
    remLabelPh:"e.g. Call a friend", remAdd:"Add", remTest:"🔔 Test notifications",
    revTitle:"Review centre ⭐", rateYou:"Rate Serenity:", revPh:"What did you love? What could be calmer?",
    revSubmit:"Submit review", aboutTitle:"About & safety 🛡️",
    aboutText:"Serenity stores everything on your device only. Your journal is encrypted with your PIN. If you are in crisis, please reach a human — you matter.",
    helpline:"🌐 Find a helpline in your country",
    navHome:"Home", navWell:"Wellness", navSage:"Sage", navMusic:"Music", navJournal:"Journal", navMore:"More",
    done:"Done", start:"Start", stop:"Stop",
    dWater:"Drink 6 glasses of water 💧", dJournal5:"Journal for 5 minutes ✍️",
    dBreathe:"1-minute breathing exercise 🌬️", dWalk:"Step outside for a walk 🚶",
    dEat:"Eat a proper meal 🍲", dSleep:"In bed by 10:30 pm 😴",
    obWelcomeT:"Welcome to Serenity 🪷", obWelcomeS:"A safe, private space just for you. No judgement here — only care.",
    obYourName:"Your name (or a nickname)", obNext:"Next →", obSkip:"Skip for now",
    obLangT:"Pick your language 🌍", obLangS:"Serenity speaks your tongue.",
    obGoalT:"What brings you here? 💜", obGoalS:"Choose anything that feels right.",
    goalTalk:"Someone to talk to", goalSleep:"Better sleep", goalMove:"Move gently",
    goalCalm:"Calm my mind", goalMusic:"Music & peace", goalWrite:"Express myself",
    obArtistT:"Who soothes your soul? 🎵", obArtistS:"Tap the artists you love — from every corner of the world.",
    obPinT:"Protect your space 🔒", obPinS:"Set a 4-digit PIN. Your journal will be encrypted with it.",
    obPinPh:"4-digit PIN", obPin2Ph:"Repeat PIN",
    obDoneT:"You're all set 🌸", obDoneS:"Whenever a heavy feeling comes, Sage is one tap away.",
    obEnter:"Enter Serenity",
    mGreat:"Glad to hear it! Hold onto this feeling — write down what made it.",
    mOkay:"Okay is more than enough. What made today okay?",
    mMeh:"Meh days pass. Want to talk to Sage or take a 5-minute walk?",
    mSad:"I'm sorry it hurts. Your feelings are valid — Sage is here 💜",
    mAnxious:"Let's slow everything down. Try the 1-minute breathing 🌬️",
    mAngry:"Anger is telling you something matters. Breathe, then move your body 💪",
    moodSaved:"Mood saved 🌸", entrySaved:"Saved to your private journal 🗝️",
    remSaved:"Reminder set ⏰", remOff:"Reminder turned off", remDel:"Reminder deleted",
    pinSet:"PIN protection is ON 🔒", pinWrong:"Wrong PIN — try again 💜",
    notifNeed:"Tap 'Test notifications' and allow permission so reminders can reach you.",
    notifOk:"Notifications work! You'll get gentle nudges 🔔", notifBlocked:"Notifications are blocked in browser settings.",
    thanksReview:"Thank you for rating Serenity 🌸", reviewAdded:"Review submitted ⭐",
    dataExported:"Data exported 📦", resetDone:"Wiping everything…",
    voiceOn:"Voice mode on — just talk 🎙️", voiceOff:"Voice mode off",
    voiceUnsupported:"Voice needs Chrome or Edge — typing works perfectly here too 💜",
    voiceHint:"Tap 🎙️ to talk instead of writing",
    widgetsTitle:"Your widgets", addWidget:"+ Add",
    breathIn:"Breathe in", breathHold:"Hold", breathOut:"Breathe out",
    favAdded:"Added to favourites ❤️", favRemoved:"Removed from favourites",
    jEmpty:"No entries yet. This blank page is waiting for you 🕊️",
    locked:"🔒 Encrypted", delEntry:"Delete", confirmDel:"Delete this entry?",
    sageRemAdded:"Done — I'll remind you:", jLockedNote:"Entries are encrypted with your PIN."
  },
  es: {
    goodMorning:"Buenos días", goodAfternoon:"Buenas tardes", goodEvening:"Buenas noches",
    lockTitle:"Bienvenido de nuevo", lockSub:"Ingresa tu PIN para abrir tu espacio seguro", forgotPin:"¿Olvidaste tu PIN?",
    affLabel:"✨ Afirmación de hoy", moodQ:"¿Cómo te sientes ahora?",
    tTalk:"Habla con<br>Sage", tMove:"Mueve<br>tu cuerpo", tListen:"Sonidos<br>relajantes",
    tWrite:"Vacía tu<br>mente", tBreathe:"Respira<br>conmigo", tRemind:"Recordatorios<br>diarios",
    todayTitle:"Hoy para ti", upNext:"A continuación ⏰", manage:"Gestionar",
    sageName:"Sage — tu amigo sabio", sageStatus:"aquí para escucharte", chatPh:"Di cualquier cosa… escucho",
    wellTitle:"Muévete y respira", weekPlan:"Tu plan de 7 días", plansTitle:"Rutinas suaves",
    breatheCta:"¿Sientes agobio?", startBreath:"Respiración de 1 minuto",
    musicTitle:"Biblioteca relajante", calmSounds:"Sonidos calmos 🌧️",
    calmSoundsSub:"Suena al instante — sin descargas.",
    artistTitle:"Artistas para un alma calmada 🌍", tabAll:"Todos", tabFav:"❤️ Mis favoritos",
    journalTitle:"Expresión libre",
    journalHint:"Esta página es tuya. Sin reglas ni juicios — escribe lo que sientas. 🕊️",
    jTitlePh:"Un título (opcional)", jTextPh:"Querido diario…", jSave:"Guardar en privado 🗝️", jYour:"Tus entradas",
    moreTitle:"Cuidado y comunidad", remTitle:"Recordatorios diarios ⏰",
    remSub:"Serenity te avisará con notificaciones mientras la app esté abierta.",
    remLabelPh:"ej. Llamar a un amigo", remAdd:"Añadir", remTest:"🔔 Probar notificaciones",
    revTitle:"Reseñas ⭐", rateYou:"Califica Serenity:", revPh:"¿Qué te gustó? ¿Qué podríamos mejorar?",
    revSubmit:"Enviar reseña", aboutTitle:"Acerca de y seguridad 🛡️",
    aboutText:"Serenity guarda todo solo en tu dispositivo. Tu diario se cifra con tu PIN. Si estás en crisis, habla con una persona — importas.",
    helpline:"🌐 Encuentra una línea de ayuda",
    navHome:"Inicio", navWell:"Bienestar", navSage:"Sage", navMusic:"Música", navJournal:"Diario", navMore:"Más",
    done:"Listo", start:"Empezar", stop:"Parar",
    dWater:"Bebe 6 vasos de agua 💧", dJournal5:"Escribe 5 minutos ✍️",
    dBreathe:"Respiración de 1 minuto 🌬️", dWalk:"Sal a caminar 🚶",
    dEat:"Come algo bueno 🍲", dSleep:"A la cama antes de las 22:30 😴",
    obWelcomeT:"Bienvenido a Serenity 🪷", obWelcomeS:"Un espacio seguro y privado para ti. Aquí solo hay cuidado.",
    obYourName:"Tu nombre (o apodo)", obNext:"Siguiente →", obSkip:"Saltar por ahora",
    obLangT:"Elige tu idioma 🌍", obLangS:"Serenity habla tu idioma.",
    obGoalT:"¿Qué te trae aquí? 💜", obGoalS:"Elige lo que sientas.",
    goalTalk:"Alguien con quien hablar", goalSleep:"Dormir mejor", goalMove:"Moverme suave",
    goalCalm:"Calmar mi mente", goalMusic:"Música y paz", goalWrite:"Expresarme",
    obArtistT:"¿Quién calma tu alma? 🎵", obArtistS:"Toca los artistas que amas — de todo el mundo.",
    obPinT:"Protege tu espacio 🔒", obPinS:"Pon un PIN de 4 dígitos. Tu diario se cifrará con él.",
    obPinPh:"PIN de 4 dígitos", obPin2Ph:"Repite el PIN",
    obDoneT:"¡Todo listo 🌸", obDoneS:"Cuando llegue un peso, Sage está a un toque.",
    obEnter:"Entrar a Serenity",
    moodSaved:"Estado guardado 🌸", entrySaved:"Guardado en tu diario privado 🗝️",
    remSaved:"Recordatorio creado ⏰", pinSet:"Protección PIN activada 🔒", pinWrong:"PIN incorrecto 💜",
    thanksReview:"Gracias por calificar 🌸", breathIn:"Inhala", breathHold:"Sostén", breathOut:"Exhala",
    jEmpty:"Aún no hay entradas. Esta página en blanco te espera 🕊️", locked:"🔒 Cifrado", delEntry:"Borrar",
    dataExported:"Datos exportados 📦"
  },
  fr: {
    goodMorning:"Bonjour", goodAfternoon:"Bon après-midi", goodEvening:"Bonsoir",
    lockTitle:"Bon retour", lockSub:"Entrez votre code pour ouvrir votre espace sûr", forgotPin:"Code oublié ?",
    affLabel:"✨ Affirmation du jour", moodQ:"Comment vous sentez-vous ?",
    tTalk:"Parlez à<br>Sage", tMove:"Bougez<br>votre corps", tListen:"Sons<br>apaisants",
    tWrite:"Videz<br>votre tête", tBreathe:"Respirez<br>avec moi", tRemind:"Rappels<br>quotidiens",
    todayTitle:"Pour vous aujourd'hui", upNext:"À venir ⏰", manage:"Gérer",
    sageName:"Sage — votre ami sage", sageStatus:"toujours à l'écoute", chatPh:"Dites tout… j'écoute",
    wellTitle:"Bouger & respirer", weekPlan:"Votre plan 7 jours", plansTitle:"Séances douces",
    breatheCta:"Submergé(e) ?", startBreath:"Respiration 1 minute",
    musicTitle:"Bibliothèque apaisante", calmSounds:"Sons calmes 🌧️",
    calmSoundsSub:"Lecture instantanée — sans téléchargement.",
    artistTitle:"Artistes pour une âme calme 🌍", tabAll:"Tous", tabFav:"❤️ Mes favoris",
    journalTitle:"Expression libre",
    journalHint:"Cette page est la vôtre. Sans règles ni jugements — écrivez ce que vous ressentez. 🕊️",
    jTitlePh:"Un titre (facultatif)", jTextPh:"Cher journal…", jSave:"Enregistrer en privé 🗝️", jYour:"Vos notes",
    moreTitle:"Soin & communauté", remTitle:"Rappels quotidiens ⏰",
    remSub:"Serenity vous rappellera doucement quand l'app est ouverte.",
    remLabelPh:"ex. Appeler un ami", remAdd:"Ajouter", remTest:"🔔 Tester les notifications",
    revTitle:"Avis ⭐", rateYou:"Notez Serenity :", revPh:"Qu'avez-vous aimé ? Que peut-on améliorer ?",
    revSubmit:"Envoyer l'avis", aboutTitle:"À propos & sécurité 🛡️",
    aboutText:"Serenity stocke tout sur votre appareil. Votre journal est chiffré avec votre code. En cas de crise, parlez à un humain — vous comptez.",
    helpline:"🌐 Trouver une ligne d'écoute",
    navHome:"Accueil", navWell:"Bien-être", navSage:"Sage", navMusic:"Musique", navJournal:"Journal", navMore:"Plus",
    done:"Terminé", start:"Démarrer", stop:"Arrêter",
    dWater:"Boire 6 verres d'eau 💧", dJournal5:"Écrire 5 minutes ✍️",
    dBreathe:"Respiration 1 minute 🌬️", dWalk:"Sortir marcher 🚶",
    dEat:"Manger un vrai repas 🍲", dSleep:"Au lit avant 22h30 😴",
    obWelcomeT:"Bienvenue dans Serenity 🪷", obWelcomeS:"Un espace sûr et privé, juste pour vous.",
    obYourName:"Votre prénom (ou surnom)", obNext:"Suivant →", obSkip:"Pour l'instant, passer",
    obLangT:"Choisissez votre langue 🌍", obLangS:"Serenity parle votre langue.",
    obGoalT:"Qu'est-ce qui vous amène ? 💜", obGoalS:"Choisissez ce qui vous parle.",
    goalTalk:"Quelqu'un à qui parler", goalSleep:"Mieux dormir", goalMove:"Bouger en douceur",
    goalCalm:"Apaiser mon esprit", goalMusic:"Musique & paix", goalWrite:"M'exprimer",
    obArtistT:"Qui apaise votre âme ? 🎵", obArtistS:"Touchez les artistes que vous aimez — du monde entier.",
    obPinT:"Protégez votre espace 🔒", obPinS:"Code à 4 chiffres. Votre journal sera chiffré.",
    obPinPh:"Code à 4 chiffres", obPin2Ph:"Retapez le code",
    obDoneT:"Tout est prêt 🌸", obDoneS:"Quand le cœur pèse, Sage est à un geste.",
    obEnter:"Entrer dans Serenity",
    moodSaved:"Humeur enregistrée 🌸", entrySaved:"Dans votre journal privé 🗝️",
    remSaved:"Rappel créé ⏰", pinSet:"Code activé 🔒", pinWrong:"Code incorrect 💜",
    thanksReview:"Merci pour votre note 🌸", breathIn:"Inspirez", breathHold:"Retenez", breathOut:"Expirez",
    jEmpty:"Aucune note. Cette page blanche vous attend 🕊️", locked:"🔒 Chiffré", delEntry:"Supprimer",
    dataExported:"Données exportées 📦"
  },
  pt: {
    goodMorning:"Bom dia", goodAfternoon:"Boa tarde", goodEvening:"Boa noite",
    lockTitle:"Bem-vindo de volta", lockSub:"Digite seu PIN para abrir seu espaço seguro", forgotPin:"Esqueceu o PIN?",
    affLabel:"✨ Afirmação de hoje", moodQ:"Como você está se sentindo agora?",
    tTalk:"Fale com<br>o Sage", tMove:"Mexa<br>o corpo", tListen:"Sons<br>calmantes",
    tWrite:"Esvazie<br>a mente", tBreathe:"Respire<br>comigo", tRemind:"Lembretes<br>diários",
    todayTitle:"Hoje por você", upNext:"A seguir ⏰", manage:"Gerenciar",
    sageName:"Sage — seu amigo sábio", sageStatus:"aqui para ouvir", chatPh:"Diga qualquer coisa… estou ouvindo",
    wellTitle:"Mova-se & respire", weekPlan:"Seu plano de 7 dias", plansTitle:"Treinos suaves",
    breatheCta:"Se sentindo sobrecarregado?", startBreath:"Respiração de 1 minuto",
    musicTitle:"Biblioteca calmante", calmSounds:"Sons calmos 🌧️",
    calmSoundsSub:"Toca na hora — sem downloads.",
    artistTitle:"Artistas para a alma calma 🌍", tabAll:"Todos", tabFav:"❤️ Meus favoritos",
    journalTitle:"Expressão livre",
    journalHint:"Esta página é sua. Sem regras nem julgamentos — escreva o que sentir. 🕊️",
    jTitlePh:"Um título (opcional)", jTextPh:"Querido diário…", jSave:"Salvar em sigilo 🗝️", jYour:"Suas anotações",
    moreTitle:"Cuidado & comunidade", remTitle:"Lembretes diários ⏰",
    remSub:"Serenity avisa com notificações enquanto o app está aberto.",
    remLabelPh:"ex. Ligar para um amigo", remAdd:"Adicionar", remTest:"🔔 Testar notificações",
    revTitle:"Avaliações ⭐", rateYou:"Avalie o Serenity:", revPh:"O que você amou? O que pode melhorar?",
    revSubmit:"Enviar avaliação", aboutTitle:"Sobre & segurança 🛡️",
    aboutText:"Tudo fica só no seu aparelho. Seu diário é criptografado pelo PIN. Em crise, fale com um humano — você importa.",
    helpline:"🌐 Encontre uma linha de apoio",
    navHome:"Início", navWell:"Bem-estar", navSage:"Sage", navMusic:"Música", navJournal:"Diário", navMore:"Mais",
    done:"Pronto", start:"Iniciar", stop:"Parar",
    dWater:"Beba 6 copos de água 💧", dJournal5:"Escreva por 5 minutos ✍️",
    dBreathe:"Respiração de 1 minuto 🌬️", dWalk:"Saia para caminhar 🚶",
    dEat:"Coma uma refeição de verdade 🍲", dSleep:"Na cama até 22h30 😴",
    obWelcomeT:"Bem-vindo ao Serenity 🪷", obWelcomeS:"Um espaço seguro e só seu. Aqui só existe cuidado.",
    obYourName:"Seu nome (ou apelido)", obNext:"Próximo →", obSkip:"Pular por enquanto",
    obLangT:"Escolha seu idioma 🌍", obLangS:"Serenity fala o seu idioma.",
    obGoalT:"O que te traz aqui? 💜", obGoalS:"Escolha o que fizer sentido.",
    goalTalk:"Alguém para conversar", goalSleep:"Dormir melhor", goalMove:"Mover-me suave",
    goalCalm:"Acalmar a mente", goalMusic:"Música & paz", goalWrite:"Me expressar",
    obArtistT:"Quem acalma a sua alma? 🎵", obArtistS:"Toque nos artistas que você ama — do mundo todo.",
    obPinT:"Proteja seu espaço 🔒", obPinS:"Defina um PIN de 4 dígitos. Seu diário será criptografado.",
    obPinPh:"PIN de 4 dígitos", obPin2Ph:"Repita o PIN",
    obDoneT:"Tudo pronto 🌸", obDoneS:"Quando o peso chegar, o Sage está a um toque.",
    obEnter:"Entrar no Serenity",
    moodSaved:"Humor salvo 🌸", entrySaved:"No seu diário secreto 🗝️",
    remSaved:"Lembrete criado ⏰", pinSet:"PIN ativado 🔒", pinWrong:"PIN errado 💜",
    thanksReview:"Obrigado por avaliar 🌸", breathIn:"Inspire", breathHold:"Segure", breathOut:"Expire",
    jEmpty:"Sem anotações ainda. Esta página em branco espera por você 🕊️", locked:"🔒 Criptografado", delEntry:"Excluir",
    dataExported:"Dados exportados 📦"
  },
  hi: {
    goodMorning:"सुप्रभात", goodAfternoon:"नमस्कार", goodEvening:"शुभ संध्या",
    lockTitle:"वापसी पर स्वागत है", lockSub:"अपने सुरक्षित स्थान के लिए PIN डालें", forgotPin:"PIN भूल गए?",
    affLabel:"✨ आज का संकल्प", moodQ:"अब आप कैसा महसूस कर रहे हैं?",
    tTalk:"सेज से<br>बात करें", tMove:"शरीर<br>हिलाएँ", tListen:"सुकून की<br>धुनें",
    tWrite:"मन<br>खाली करें", tBreathe:"मेरे साथ<br>साँस लें", tRemind:"रोज़ की<br>यादानी",
    todayTitle:"आज आपके लिए", upNext:"आगे ⏰", manage:"प्रबंधित करें",
    sageName:"सेज — आपका समझदार मित्र", sageStatus:"हमेशा सुनने के लिए", chatPh:"कुछ भी कहें… मैं सुन रहा हूँ",
    wellTitle:"हिलें और साँस लें", weekPlan:"आपकी 7-दिन योजना", plansTitle:"कोमल व्यायाम",
    breatheCta:"भारीपन महसूस हो रहा है?", startBreath:"1-मिनट प्राणायाम",
    musicTitle:"सुकून लाइब्रेरी", calmSounds:"शांत आवाज़ें 🌧️",
    calmSoundsSub:"तुरंत बजती हैं — कोई डाउनलोड नहीं।",
    artistTitle:"शांत आत्मा के लिए कलाकार 🌍", tabAll:"सभी", tabFav:"❤️ मेरे पसंदीदा",
    journalTitle:"मन की बात",
    journalHint:"यह पन्ना आपका है। कोई नियम नहीं, कोई फ़ैसला नहीं — जो दिल में है लिख दें। 🕊️",
    jTitlePh:"शीर्षक (ज़रूरी नहीं)", jTextPh:"प्रिय डायरी…", jSave:"गोपनीय सहेजें 🗝️", jYour:"आपके पन्ने",
    moreTitle:"देखभाल व समुदाय", remTitle:"रोज़ की यादानियाँ ⏰",
    remSub:"ऐप खुला रहते सेरेनिटी सूचनाओं से याद दिलाएगा।",
    remLabelPh:"जैसे: दोस्त को फ़ोन करना", remAdd:"जोड़ें", remTest:"🔔 सूचना जाँचें",
    revTitle:"समीक्षा केंद्र ⭐", rateYou:"सेरेनिटी को रेट करें:", revPh:"क्या पसंद आया? और बेहतर क्या हो सकता है?",
    revSubmit:"समीक्षा भेजें", aboutTitle:"परिचय व सुरक्षा 🛡️",
    aboutText:"सारा डेटा केवल आपके फ़ोन में रहता है। आपकी डायरी PIN से एन्क्रिप्ट रहती है। मुश्किल घड़ी में किसी इंसान से बात करें — आप मायने रखते हैं।",
    helpline:"🌐 अपना हेल्पलाइन खोजें",
    navHome:"होम", navWell:"स्वास्थ्य", navSage:"सेज", navMusic:"संगीत", navJournal:"डायरी", navMore:"और",
    done:"पूर्ण", start:"शुरू", stop:"रोकें",
    dWater:"6 गिलास पानी पिएँ 💧", dJournal5:"5 मिनट लिखें ✍️",
    dBreathe:"1-मिनट प्राणायाम 🌬️", dWalk:"बाहर टहलने जाएँ 🚶",
    dEat:"पूरा भोजन करें 🍲", dSleep:"10:30 ब तक सो जाएँ 😴",
    obWelcomeT:"सेरेनिटी में आपका स्वागत है 🪷", obWelcomeS:"आपके लिए एक सुरक्षित, निजी स्थान। यहाँ सिर्फ़ फ़िक्र है, फ़ैसला नहीं।",
    obYourName:"आपका नाम (या बुलाने का नाम)", obNext:"आगे →", obSkip:"अभी छोड़ें",
    obLangT:"अपनी भाषा चुनें 🌍", obLangS:"सेरेनिटी आपकी भाषा बोलता है।",
    obGoalT:"आप यहाँ क्यों आए? 💜", obGoalS:"जो ठीक लगे चुनें।",
    goalTalk:"बात करने को कोई", goalSleep:"अच्छी नींद", goalMove:"हल्की हलचल",
    goalCalm:"मन की शांति", goalMusic:"संगीत व सुकून", goalWrite:"अपना मन खोलूँ",
    obArtistT:"आपकी आत्मा को कौन सुकून देता है? 🎵", obArtistS:"अपने पसंदीदा कलाकार चुनें — दुनिया भर से।",
    obPinT:"अपना स्थान सुरक्षित रखें 🔒", obPinS:"4 अंकों का PIN रखें। डायरी उसी से एन्क्रिप्ट होगी।",
    obPinPh:"4 अंकों का PIN", obPin2Ph:"PIN दोहराएँ",
    obDoneT:"सब तैयार 🌸", obDoneS:"जब भारीपन आए, सेज एक टैप दूर है।",
    obEnter:"सेरेनिटी खोलें",
    moodSaved:"मूड सहेजा गया 🌸", entrySaved:"आपकी निजी डायरी में 🗝️",
    remSaved:"यादानी बनी ⏰", pinSet:"PIN सुरक्षा चालू 🔒", pinWrong:"ग़लत PIN 💜",
    thanksReview:"रेटिंग के लिए धन्यवाद 🌸", breathIn:"साँस लें", breathHold:"रोकें", breathOut:"साँस छोड़ें",
    jEmpty:"अभी कुछ नहीं। यह खाली पन्ना आपका इंतज़ार कर रहा है 🕊️", locked:"🔒 एन्क्रिप्टेड", delEntry:"मिटाएँ",
    dataExported:"डेटा निर्यात हुआ 📦"
  },
  ar: {
    goodMorning:"صباح الخير", goodAfternoon:"طاب يومك", goodEvening:"مساء الخير",
    lockTitle:"أهلاً بعودتك", lockSub:"أدخل الرمز لفتح مساحتك الآمنة", forgotPin:"نسيت الرمز؟",
    affLabel:"✨ تأكيد اليوم", moodQ:"كيف تشعر الآن؟",
    tTalk:"تحدّث مع<br>سايج", tMove:"حرّك<br>جسدك", tListen:"أصوات<br>مطمئنة",
    tWrite:"أفرِغ<br>عقلك", tBreathe:"تنفّس<br>معّي", tRemind:"تذكيرات<br>يومية",
    todayTitle:"اليوم لأجلك", upNext:"القادم ⏰", manage:"إدارة",
    sageName:"سايج — صديقك الحكيم", sageStatus:"دائماً مصغٍ إليك", chatPh:"قل أي شيء… أستمع إليك",
    wellTitle:"تحرّك وتنفس", weekPlan:"خطتك لـ7 أيام", plansTitle:"تمارين لطيفة",
    breatheCta:"تشعر بالضغط؟", startBreath:"تنفس لمدة دقيقة",
    musicTitle:"مكتبة الهدوء", calmSounds:"أصوات هادئة 🌧️",
    calmSoundsSub:"تعمل فوراً — بلا تنزيلات.",
    artistTitle:"فنانون لروح هادئة 🌍", tabAll:"الكل", tabFav:"❤️ مفضلاتي",
    journalTitle:"تعبير حر",
    journalHint:"هذه الصفحة ملكك. بلا قواعد ولا أحكام — اكتب ما في قلبك. 🕊️",
    jTitlePh:"عنوان (اختياري)", jTextPh:"عزيزتي المذكرات…", jSave:"حفظ بسرّية 🗝️", jYour:"مدوناتك",
    moreTitle:"الرعاية والمجتمع", remTitle:"التذكيرات اليومية ⏰",
    remSub:"سيرينيتي سيذكّرك بالإشعارات طالما التطبيق مفتوح.",
    remLabelPh:"مثال: اتصل بصديق", remAdd:"إضافة", remTest:"🔔 تجربة الإشعارات",
    revTitle:"مركز التقييم ⭐", rateYou:"قيّم سيرينيتي:", revPh:"ماذا أحببت؟ وما الذي يمكن أن يكون أهدأ؟",
    revSubmit:"أرسل التقييم", aboutTitle:"حول وآمان 🛡️",
    aboutText:"سيرينيتي يحفظ كل شيء على جهازك فقط. مذكراتك مشفرة برمزك. عند أي أزمة، تحدث مع إنسان — أنت مهم.",
    helpline:"🌐 ابحث عن خط مساندة",
    navHome:"الرئيسية", navWell:"العافية", navSage:"سايج", navMusic:"الموسيقى", navJournal:"المذكرات", navMore:"المزيد",
    done:"تم", start:"ابدأ", stop:"أوقف",
    dWater:"اشرب 6 أكواب ماء 💧", dJournal5:"اكتب 5 دقائق ✍️",
    dBreathe:"تمرين تنفس دقيقة 🌬️", dWalk:"اخرج للمشي 🚶",
    dEat:"تناول وجبة جيدة 🍲", dSleep:"في السرير قبل 10:30 😴",
    obWelcomeT:"أهلاً بك في سيرينيتي 🪷", obWelcomeS:"مساحة آمنة وخاصة لك وحدك. هنا عناية بلا أحكام.",
    obYourName:"اسمك (أو لقبك)", obNext:"التالي ←", obSkip:"التجاوز الآن",
    obLangT:"اختر لغتك 🌍", obLangS:"سيرينيتي يتحدث لغتك.",
    obGoalT:"ما الذي أتى بك؟ 💜", obGoalS:"اختر ما يناسبك.",
    goalTalk:"من أتكلم معه", goalSleep:"نوم أفضل", goalMove:"حركة لطيفة",
    goalCalm:"هدوء البال", goalMusic:"موسيقى وسكينة", goalWrite:"أعبّر عن نفسي",
    obArtistT:"من يطمئن روحك؟ 🎵", obArtistS:"اختر الفنانين الذين تحبهم — من كل العالم.",
    obPinT:"احمِ مساحتك 🔒", obPinS:"ضع رمزًا من 4 أرقام. ستُشفَّر مذكراتك به.",
    obPinPh:"رمز من 4 أرقام", obPin2Ph:"أعد الرمز",
    obDoneT:"كل شيء جاهز 🌸", obDoneS:"عندما يثقل القلب، سايج على بعد لمسة.",
    obEnter:"ادخل سيرينيتي",
    moodSaved:"حُفظت الحالة 🌸", entrySaved:"في مذكراتك الخاصة 🗝️",
    remSaved:"أُنشئ التذكير ⏰", pinSet:"حماية الرمز مفعّلة 🔒", pinWrong:"رمز خاطئ 💜",
    thanksReview:"شكراً لتقييمك 🌸", breathIn:"شهيق", breathHold:"احبس", breathOut:"زفير",
    jEmpty:"لا مدونات بعد. هذه الصفحة البيضاء بانتظارك 🕊️", locked:"🔒 مشفر", delEntry:"حذف",
    dataExported:"تم التصدير 📦"
  },
  zh: {
    goodMorning:"早上好", goodAfternoon:"下午好", goodEvening:"晚上好",
    lockTitle:"欢迎回来", lockSub:"输入密码，打开你的安全空间", forgotPin:"忘记密码？",
    affLabel:"✨ 今日肯定语", moodQ:"你现在感觉怎么样？",
    tTalk:"与智者<br>聊聊", tMove:"活动<br>身体", tListen:"疗愈<br>音乐",
    tWrite:"清空<br>大脑", tBreathe:"跟我<br>呼吸", tRemind:"每日<br>提醒",
    todayTitle:"今日为你", upNext:"接下来 ⏰", manage:"管理",
    sageName:"Sage — 你的智慧朋友", sageStatus:"永远在这里倾听", chatPh:"说什么都可以…我在听",
    wellTitle:"动起来·深呼吸", weekPlan:"你的7天计划", plansTitle:"温和运动库",
    breatheCta:"觉得透不过气？", startBreath:"开始1分钟呼吸",
    musicTitle:"疗愈音乐馆", calmSounds:"疗愈声音 🌧️",
    calmSoundsSub:"即时播放 — 无需下载。",
    artistTitle:"安抚灵魂的世界音乐人 🌍", tabAll:"全部", tabFav:"❤️ 我的最爱",
    journalTitle:"自由书写",
    journalHint:"这一页属于你。没有规则，没有评判——写下心里的一切。🕊️",
    jTitlePh:"标题（可留空）", jTextPh:"亲爱的日记……", jSave:"私密保存 🗝️", jYour:"你的篇章",
    moreTitle:"关怀与社区", remTitle:"每日提醒 ⏰",
    remSub:"应用开启时，Serenity 会用通知温柔提醒你了。",
    remLabelPh:"如：给朋友打电话", remAdd:"添加", remTest:"🔔 测试通知",
    revTitle:"评价中心 ⭐", rateYou:"给 Serenity 打分：", revPh:"你喜欢什么？什么可以更治愈？",
    revSubmit:"提交评价", aboutTitle:"关于与安全 🛡️",
    aboutText:"Serenity 的数据只存在你的设备上。日记用密码加密。如果你正处于危机，请寻找真人帮助——你很重要。",
    helpline:"🌐 查找你所在国家的心理热线",
    navHome:"首页", navWell:"疗愈", navSage:"智者", navMusic:"音乐", navJournal:"日记", navMore:"更多",
    done:"完成", start:"开始", stop:"停止",
    dWater:"喝6杯水 💧", dJournal5:"书写5分钟 ✍️",
    dBreathe:"1分钟呼吸练习 🌬️", dWalk:"出门散步 🚶",
    dEat:"好好吃一顿 🍲", dSleep:"10:30 前上床 😴",
    obWelcomeT:"欢迎来到 Serenity 🪷", obWelcomeS:"一个只属于你的安全私密空间，这里只有关怀。",
    obYourName:"你的名字（或昵称）", obNext:"下一步 →", obSkip:"暂时跳过",
    obLangT:"选择语言 🌍", obLangS:"Serenity 会说你的语言。",
    obGoalT:"今天为什么而来？💜", obGoalS:"选择所有符合你心意的。",
    goalTalk:"想找人聊聊", goalSleep:"睡得更好", goalMove:"温和运动",
    goalCalm:"让心平静", goalMusic:"音乐与安宁", goalWrite:"表达自己",
    obArtistT:"谁最能安抚你的灵魂？🎵", obArtistS:"点击你喜爱的音乐人——来自世界各地。",
    obPinT:"保护你的空间 🔒", obPinS:"设置4位密码，你的日记将用它加密。",
    obPinPh:"4位密码", obPin2Ph:"重复密码",
    obDoneT:"一切就绪 🌸", obDoneS:"当心里沉重时，Sage 只需一键。",
    obEnter:"进入 Serenity",
    moodSaved:"心情已保存 🌸", entrySaved:"已存入私密日记 🗝️",
    remSaved:"提醒已设置 ⏰", pinSet:"密码保护已开启 🔒", pinWrong:"密码错误 💜",
    thanksReview:"感谢你的评价 🌸", breathIn:"吸气", breathHold:"屏息", breathOut:"呼气",
    jEmpty:"还没有篇章。这页空白在等你 🕊️", locked:"🔒 已加密", delEntry:"删除",
    dataExported:"数据已导出 📦"
  }
};
const LANGS = [
  {code:"en", name:"English", flag:"🇬🇧"}, {code:"es", name:"Español", flag:"🇪🇸"},
  {code:"fr", name:"Français", flag:"🇫🇷"}, {code:"pt", name:"Português", flag:"🇵🇹"},
  {code:"hi", name:"हिन्दी", flag:"🇮🇳"}, {code:"ar", name:"العربية", flag:"🇪🇬"},
  {code:"zh", name:"中文", flag:"🇨🇳"}
];
let lang = "en";
function t(k){ return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; }
function applyI18n(){
  document.querySelectorAll("[data-i18n]").forEach(el=>{ el.innerHTML = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>{ el.placeholder = t(el.dataset.i18nPh); });
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
  const l = LANGS.find(x=>x.code===lang);
  $("#lang-code").textContent = l ? l.code.toUpperCase() : "EN";
}

/* ============================ 2. DATA ============================ */
const AFFIRMATIONS = [
  "I am allowed to take up space, exactly as I am today.",
  "This feeling is a visitor, not a permanent resident.",
  "I don't have to be perfect to be worthy of love.",
  "Small steps are still steps. I'm proud of the ones I took.",
  "My pace is valid. Healing isn't a race.",
  "Today I choose one kind thing for myself.",
  "I can hold both pain and hope in the same heart.",
  "The sun rose for me again today — there's a reason.",
  "I am not behind in life. I am where my story is.",
  "Asking for help is one of my bravest muscles.",
  "Even the deepest night ends. So will this.",
  "I deserve the same care I so freely give others.",
  "My worth is not measured by my productivity.",
  "I'm rebuilding, and even invisible work counts.",
  "It's okay to rest before I'm finished.",
  "I have survived 100% of my hardest days so far.",
  "Peace is a practice, and I'm allowed to be a beginner.",
  "What I feel is valid. What I do with it is my power.",
  "Someone, somewhere, is glad I exist.",
  "I release today what I could not carry."
];

const ARTISTS = [
  {n:"Enya",c:"Ireland",f:"🇮🇪",g:"ambient",d:"Ethereal Celtic new-age — like floating on clouds."},
  {n:"Brian Eno",c:"England",f:"🇬🇧",g:"ambient",d:"Father of ambient. 'Music for Airports' melts the noise away."},
  {n:"Ólafur Arnalds",c:"Iceland",f:"🇮🇸",g:"piano",d:"Soft neo-classical strings & piano for rainy evenings."},
  {n:"Ludovico Einaudi",c:"Italy",f:"🇮🇹",g:"piano",d:"Piano that feels like a warm hug — try 'Nuvole Bianche'."},
  {n:"Yiruma",c:"South Korea",f:"🇰🇷",g:"piano",d:"'River Flows in You' — gentle Korean piano poetry."},
  {n:"Erik Satie",c:"France",f:"🇫🇷",g:"piano",d:"Gymnopédies: the original calm — slow, drifting, dreamlike."},
  {n:"Frédéric Chopin",c:"Poland",f:"🇵🇱",g:"piano",d:"Nocturnes — moonlight turned into music."},
  {n:"Joe Hisaishi",c:"Japan",f:"🇯🇵",g:"film",d:"Studio Ghibli soundtracks — pure childhood comfort."},
  {n:"Kitaro",c:"Japan",f:"🇯🇵",g:"ambient",d:"Japanese electronic zen — Silk Roads and skylines."},
  {n:"A.R. Rahman",c:"India",f:"🇮🇳",g:"film",d:"Sufi-tinged Indian melodies that lift heavy hearts."},
  {n:"Anoushka Shankar",c:"India",f:"🇮🇳",g:"world",d:"Sitar ragas at sunset — meditative and regal."},
  {n:"Ravi Shankar",c:"India",f:"🇮🇳",g:"world",d:"The sitar legend — ragas for the deepest calm."},
  {n:"Mercan Dede",c:"Türkiye",f:"🇹🇷",g:"world",d:"Sufi ney flute meets electronic — whirling calm."},
  {n:"Hossein Alizadeh",c:"Iran",f:"🇮🇷",g:"world",d:"Persian tar & setar — ancient, hypnotic serenity."},
  {n:"Umm Kulthum",c:"Egypt",f:"🇪🇬",g:"world",d:"Star of the East — long, soul-stirring classics."},
  {n:"Dhafer Youssef",c:"Tunisia",f:"🇹🇳",g:"jazz",d:"Oud-jazz from the Mediterranean — tender and floating."},
  {n:"Wardruna",c:"Norway",f:"🇳🇴",g:"ambient",d:"Nordic ambient with old drums — the forest breathing."},
  {n:"Mari Boine",c:"Sápmi (Norway)",f:"🇳🇴",g:"world",d:"Sámi songs under the northern lights."},
  {n:"Ali Farka Touré",c:"Mali",f:"🇲🇱",g:"world",d:"Desert blues — the calm of the Sahel at dusk."},
  {n:"Asa",c:"Nigeria",f:"🇳🇬",g:"soul",d:"Afro-soul with honey-smooth vocals — try 'Dreamer Girl'."},
  {n:"Vusi Mahlasela",c:"South Africa",f:"🇿🇦",g:"soul",d:"'The Voice' — gentle South African folk wisdom."},
  {n:"Sauti Sol",c:"Kenya",f:"🇰🇪",g:"soul",d:"Soft, sunny East African harmonies."},
  {n:"Antônio Carlos Jobim",c:"Brazil",f:"🇧🇷",g:"soul",d:"Bossa nova king — 'The Girl from Ipanema'."},
  {n:"Ibrahim Ferrer",c:"Cuba",f:"🇨🇺",g:"soul",d:"Buena Vista's tender, weathered bolero voice."},
  {n:"Astor Piazzolla",c:"Argentina",f:"🇦🇷",g:"world",d:"Nuevo tango — sad, beautiful, alive."},
  {n:"Marlon Williams",c:"New Zealand",f:"🇳🇿",g:"soul",d:"Soft country-folk from Aotearoa."},
  {n:"Ben&Ben",c:"Philippines",f:"🇵🇭",g:"soul",d:"Warm Filipino folk-pop — try 'Leaves'."},
  {n:"Payung Teduh",c:"Indonesia",f:"🇮🇩",g:"soul",d:"'Akad' — café-quiet Indonesian indie."},
  {n:"Loreena McKennitt",c:"Canada",f:"🇨🇦",g:"world",d:"Celtic & Middle-Eastern musical journeys."},
  {n:"Bill Evans",c:"USA",f:"🇺🇸",g:"jazz",d:"Impressionist jazz piano — late-night stillness."},
  {n:"Nina Simone",c:"USA",f:"🇺🇸",g:"jazz",d:"Velvet voice that sits with your sadness."},
  {n:"Buika",c:"Spain",f:"🇪🇸",g:"world",d:"Flamenco with a gentle, aching soul."},
  /* ---- Afrobeats / Afro-pop ---- */
  {n:"Burna Boy",c:"Nigeria",f:"🇳🇬",g:"afrobeats",d:"'African Giant' — Afrobeats with a rebel heartbeat."},
  {n:"Wizkid",c:"Nigeria",f:"🇳🇬",g:"afrobeats",d:"'Essence' — pure feel-good sunshine in song form."},
  {n:"Tems",c:"Nigeria",f:"🇳🇬",g:"afrobeats",d:"Velvety alté soul-Afrobeats — healing voice."},
  {n:"Davido",c:"Nigeria",f:"🇳🇬",g:"afrobeats",d:"'Reminders' — party anthems with a big heart."},
  {n:"Rema",c:"Nigeria",f:"🇳🇬",g:"afrobeats",d:"'Calm Down' says it all — easy, global grooves."},
  {n:"Omah Lay",c:"Nigeria",f:"🇳🇬",g:"afrobeats",d:"Gentle, introspective Afrobeats for heavy days."},
  {n:"Asake",c:"Nigeria",f:"🇳🇬",g:"afrobeats",d:"Fuji-fused street pop — joy as a lifestyle."},
  {n:"Ayra Starr",c:"Nigeria",f:"🇳🇬",g:"afrobeats",d:"'Rush' — bold, buttery young talent."},
  {n:"KiDi",c:"Ghana",f:"🇬🇭",g:"afrobeats",d:"'Beautiful Things' — Ghana's smooth crooner."},
  {n:"Sarkodie",c:"Ghana",f:"🇬🇭",g:"afrobeats",d:"Rap-hiplife king with proverb-heavy bars."},
  {n:"Eddy Kenzo",c:"Uganda",f:"🇺🇬",g:"afrobeats",d:"'Bigilii' — dance-now Ugandan sunshine."},
  /* ---- Amapiano & Afrobeat roots ---- */
  {n:"Kabza De Small",c:"South Africa",f:"🇿🇦",g:"amapiano",d:"King of Amapiano — soft pianos, deep log drums."},
  {n:"DJ Maphorisa",c:"South Africa",f:"🇿🇦",g:"amapiano",d:"Amapiano's loud, proud architect."},
  {n:"Tyla",c:"South Africa",f:"🇿🇦",g:"amapiano",d:"'Water' — silky Amapiano-pop crossover queen."},
  {n:"Master KG",c:"South Africa",f:"🇿🇦",g:"amapiano",d:"'Jerusalema' — the world's comfort anthem."},
  {n:"Fela Kuti",c:"Nigeria",f:"🇳🇬",g:"amapiano",d:"Afrobeat pioneer — long, hypnotic, revolutionary jams."},
  /* ---- Reggae & Dancehall ---- */
  {n:"Bob Marley",c:"Jamaica",f:"🇯🇲",g:"reggae",d:"The king — 'One Love', 'Redemption Song', everything."},
  {n:"Peter Tosh",c:"Jamaica",f:"🇯🇲",g:"reggae",d:"Mighty roots reggae with a fire in its sandals."},
  {n:"Damian Marley",c:"Jamaica",f:"🇯🇲",g:"reggae",d:"'Welcome to Jamrock' — dancehall-meets-roots poetry."},
  {n:"Chronixx",c:"Jamaica",f:"🇯🇲",g:"reggae",d:"Modern roots revival — 'Smile' for hard mornings."},
  {n:"Sean Paul",c:"Jamaica",f:"🇯🇲",g:"reggae",d:"Dancehall firestarter — pure release and rhythm."},
  {n:"Lucky Dube",c:"South Africa",f:"🇿🇦",g:"reggae",d:"South Africa's reggae voice of peace."},
  {n:"Rocky Dawuni",c:"Ghana",f:"🇬🇭",g:"reggae",d:"Ghanaian roots reggae for the hopeful heart."},
  /* ---- UK Drill ---- */
  {n:"Headie One",c:"UK",f:"🇬🇧",g:"drill",d:"UK drill's most reflective, melodious voice."},
  {n:"Central Cee",c:"UK",f:"🇬🇧",g:"drill",d:"'Band4Band' — drill with global pop pull."},
  {n:"Digga D",c:"UK",f:"🇬🇧",g:"drill",d:"Grime's little brother at its sharpest."},
  {n:"Pop Smoke",c:"USA (Brooklyn)",f:"🇺🇸",g:"drill",d:"Brooklyn drill legend — 'Dior'."},
  {n:"Unknown T",c:"UK",f:"🇬🇧",g:"drill",d:"'Deep Pockets' — drill with melodic bite."},
  /* ---- Hip-Hop ---- */
  {n:"Kendrick Lamar",c:"USA",f:"🇺🇸",g:"hiphop",d:"Pulitzer-winning storyteller — 'Alright' heals."},
  {n:"J. Cole",c:"USA",f:"🇺🇸",g:"hiphop",d:"'Love Yourz' — rap's kindest reality check."},
  {n:"Lauryn Hill",c:"USA",f:"🇺🇸",g:"hiphop",d:"The Miseducation — soul, wisdom, bars."},
  {n:"Drake",c:"Canada",f:"🇨🇦",g:"hiphop",d:"Late-night emo-rap for feelings you won't text about."},
  {n:"Eminem",c:"USA",f:"🇺🇸",g:"hiphop",d:"'Lose Yourself' — anger forged into discipline."},
  {n:"J Hus",c:"UK",f:"🇬🇧",g:"hiphop",d:"London's laid-back rap poet — 'Does It Make Sense?'."},
  /* ---- R&B ---- */
  {n:"SZA",c:"USA",f:"🇺🇸",g:"rnb",d:"Honest, hazy R&B for overthinkers."},
  {n:"Frank Ocean",c:"USA",f:"🇺🇸",g:"rnb",d:"'Pink + White' — heartbreak as fine art."},
  {n:"Daniel Caesar",c:"Canada",f:"🇨🇦",g:"rnb",d:"Gospel-soft R&B — 'Best Part'."},
  {n:"H.E.R.",c:"USA",f:"🇺🇸",g:"rnb",d:"Slow-burn soul with a guitar and grace."},
  {n:"The Weeknd",c:"Canada",f:"🇨🇦",g:"rnb",d:"Neon-noir R&B for 2am feelings."},
  /* ---- Pop ---- */
  {n:"Adele",c:"UK",f:"🇬🇧",g:"pop",d:"For when you need someone to say it bigger than you can."},
  {n:"Dua Lipa",c:"UK",f:"🇬🇧",g:"pop",d:"'Levitating' — disco-pop therapy."},
  {n:"Harry Styles",c:"UK",f:"🇬🇧",g:"pop",d:"'As It Was' — soft pop about changing."},
  {n:"Taylor Swift",c:"USA",f:"🇺🇸",g:"pop",d:"Diary-to-anthem songwriting queen."},
  {n:"Bruno Mars",c:"USA",f:"🇺🇸",g:"pop",d:"'Talking to the Moon' under a retro smile."},
  {n:"Beyoncé",c:"USA",f:"🇺🇸",g:"pop",d:"Power, healing, and harmony — 'Halo'."},
  /* ---- K-Pop ---- */
  {n:"BTS",c:"South Korea",f:"🇰🇷",g:"kpop",d:"'Spring Day' — comfort for everyone left behind."},
  {n:"BLACKPINK",c:"South Korea",f:"🇰🇷",g:"kpop",d:"Confidence in four-part harmony."},
  {n:"NewJeans",c:"South Korea",f:"🇰🇷",g:"kpop",d:"Cool, breezy Y2K K-pop."},
  {n:"IU",c:"South Korea",f:"🇰🇷",g:"kpop",d:"Korea's gentle storyteller."},
  /* ---- Rock ---- */
  {n:"Queen",c:"UK",f:"🇬🇧",g:"rock",d:"'Who Wants to Live Forever' — theatre & heart."},
  {n:"Pink Floyd",c:"UK",f:"🇬🇧",g:"rock",d:"'Wish You Were Here' — the loneliest beautiful rock song."},
  {n:"The Beatles",c:"UK",f:"🇬🇧",g:"rock",d:"'Let It Be' — the universe's lullaby, pop-rock edition."},
  {n:"Coldplay",c:"UK",f:"🇬🇧",g:"rock",d:"'Fix You' — clinically proven (by us) to help."},
  {n:"Fleetwood Mac",c:"UK/USA",f:"🇬🇧",g:"rock",d:"'Dreams' — soft-rock therapy for messy love."},
  /* ---- Indie ---- */
  {n:"Cigarettes After Sex",c:"USA",f:"🇺🇸",g:"indie",d:"Whispered slow-core for rain on windows."},
  {n:"Bon Iver",c:"USA",f:"🇺🇸",g:"indie",d:"Cabin-forged falsetto — healing in the cold."},
  {n:"Lana Del Rey",c:"USA",f:"🇺🇸",g:"indie",d:"Cinematic melancholy you can wrap around yourself."},
  {n:"Arctic Monkeys",c:"UK",f:"🇬🇧",g:"indie",d:"'Do I Wanna Know?' — midnight riffs, velvet."},
  {n:"Men I Trust",c:"Canada",f:"🇨🇦",g:"indie",d:"Dream-pop so soft it should be a pillow."},
  /* ---- EDM / Chill house ---- */
  {n:"Kygo",c:"Norway",f:"🇳🇴",g:"edm",d:"Tropical house — sunshine with headphones."},
  {n:"Avicii",c:"Sweden",f:"🇸🇪",g:"edm",d:"'The Nights' — EDM with a folk heart."},
  {n:"ODESZA",c:"USA",f:"🇺🇸",g:"edm",d:"Cinematic chill-electronic sunsets."},
  {n:"Fred again..",c:"UK",f:"🇬🇧",g:"edm",d:"'Delilah (pull me out of this)' — electronic feelings on tape."},
  /* ---- Lo-fi ---- */
  {n:"Nujabes",c:"Japan",f:"🇯🇵",g:"lofi",d:"The godfather of lo-fi hip-hop beats."},
  {n:"Tomppabeats",c:"Finland",f:"🇫🇮",g:"lofi",d:"Study-desk instrumentals, Finland edition."},
  {n:"Kupla",c:"Finland",f:"🇫🇮",g:"lofi",d:"Rainy-window lo-fi, gentle as moss."},
  {n:"Jinsang",c:"USA",f:"🇺🇸",g:"lofi",d:"'Affection' — lo-fi's warm hug."},
  /* ---- Latin ---- */
  {n:"Shakira",c:"Colombia",f:"🇨🇴",g:"latin",d:"Belly-rhythm pop royalty from Barranquilla."},
  {n:"Bad Bunny",c:"Puerto Rico",f:"🇵🇷",g:"latin",d:"Reggaeton's genre-blending powerhouse."},
  {n:"Rosalía",c:"Spain",f:"🇪🇸",g:"latin",d:"Flamenco futurism — ancient fire, new sparks."},
  {n:"Karol G",c:"Colombia",f:"🇨🇴",g:"latin",d:"Soft-hitting reggaeton with a big heart."},
  {n:"Juan Luis Guerra",c:"Dominican Rep.",f:"🇩🇴",g:"latin",d:"Bachata as blessing — velvet and strings."},
  /* ---- Desi / Bhangra ---- */
  {n:"Diljit Dosanjh",c:"India",f:"🇮🇳",g:"desi",d:"Punjabi pop charm with a movie-star smile."},
  {n:"AP Dhillon",c:"India",f:"🇮🇳",g:"desi",d:"'Brown Munde' — chill Popsid (Punjabi-pop)."},
  {n:"Sidhu Moose Wala",c:"India",f:"🇮🇳",g:"desi",d:"Legend of Punjabi rap-folk — fearless voice."},
  {n:"Arijit Singh",c:"India",f:"🇮🇳",g:"desi",d:"Bollywood's most heartbroken-in-a-good-way voice."},
  {n:"Guru Randhawa",c:"India",f:"🇮🇳",g:"desi",d:"Lemon-tree-bright Punjabi party pop."},
  /* ---- Arabic ---- */
  {n:"Fairuz",c:"Lebanon",f:"🇱🇧",g:"arabic",d:"Lebanon's immortal voice — morning music of the Levant."},
  {n:"Amr Diab",c:"Egypt",f:"🇪🇬",g:"arabic",d:"'Nour El Ain' — Mediterranean pop sunshine."},
  {n:"Nancy Ajram",c:"Lebanon",f:"🇱🇧",g:"arabic",d:"The region's feel-good pop princess."},
  {n:"Majida El Roumi",c:"Lebanon",f:"🇱🇧",g:"arabic",d:"Classical Arabic elegance — poetry set free."},
  {n:"Cheb Khaled",c:"Algeria",f:"🇩🇿",g:"arabic",d:"Rai king — 'Didi' to 'C'est la vie'."},
  /* ---- Gospel & Spiritual ---- */
  {n:"Mahalia Jackson",c:"USA",f:"🇺🇸",g:"gospel",d:"The voice that moved a nation — pure spirit."},
  {n:"Kirk Franklin",c:"USA",f:"🇺🇸",g:"gospel",d:"Gospel with sneakers on — joy that hops."},
  {n:"Sinach",c:"Nigeria",f:"🇳🇬",g:"gospel",d:"'Way Maker' — sung by hospital wards worldwide."},
  {n:"Nathaniel Bassey",c:"Nigeria",f:"🇳🇬",g:"gospel",d:"Hushed midnight worship — 'Onise Iyanu'."},
  /* ---- Country ---- */
  {n:"Johnny Cash",c:"USA",f:"🇺🇸",g:"country",d:"'Hurt' & 'Ring of Fire' — the man in black understood."},
  {n:"Dolly Parton",c:"USA",f:"🇺🇸",g:"country",d:"Jolene-sized heart, Tennessee-sized wisdom."},
  {n:"Kacey Musgraves",c:"USA",f:"🇺🇸",g:"country",d:"'Slow Burn' — cosmic country, gently lit."},
  /* ---- Blues ---- */
  {n:"B.B. King",c:"USA",f:"🇺🇸",g:"blues",d:"'The Thrill Is Gone' — sadness with its dignity intact."},
  {n:"Etta James",c:"USA",f:"🇺🇸",g:"blues",d:"'At Last' — the deepest voice ever given to heartache & hope."},
  {n:"Gary Clark Jr.",c:"USA",f:"🇺🇸",g:"blues",d:"Future-blues with fuzz pedal thunder."},
  /* ---- Funk ---- */
  {n:"Prince",c:"USA",f:"🇺🇸",g:"funk",d:"'Purple Rain' — the patron saint of purple, actually."},
  {n:"Parliament-Funkadelic",c:"USA",f:"🇺🇸",g:"funk",d:"Mothership funk — 'Flash Light'."},
  {n:"Jamiroquai",c:"UK",f:"🇬🇧",g:"funk",d:"'Virtual Insanity' — funk that never sits down."}
];
const GENRES = [
  {id:"all", label:"🌐 All"},
  {id:"afrobeats", label:"🌍 Afrobeats"}, {id:"amapiano", label:"🥁 Amapiano/Afrobeat"},
  {id:"reggae", label:"🇯🇲 Reggae"}, {id:"drill", label:"⚡ UK Drill"}, {id:"hiphop", label:"🎤 Hip-Hop"},
  {id:"rnb", label:"🍷 R&B"}, {id:"pop", label:"🌟 Pop"}, {id:"kpop", label:"💖 K-Pop"},
  {id:"rock", label:"🎸 Rock"}, {id:"indie", label:"🌙 Indie"}, {id:"edm", label:"🎛️ EDM"},
  {id:"lofi", label:"📻 Lo-fi"}, {id:"latin", label:"🔥 Latin"}, {id:"desi", label:"🪘 Desi/Bhangra"},
  {id:"arabic", label:"🌹 Arabic"}, {id:"gospel", label:"🙏 Gospel"}, {id:"country", label:"🤠 Country"},
  {id:"blues", label:"🌩️ Blues"}, {id:"funk", label:"🕺 Funk"},
  {id:"ambient", label:"🌫️ Ambient"}, {id:"piano", label:"🎹 Piano/Classical"},
  {id:"film", label:"🎬 Film scores"}, {id:"world", label:"🪕 World"}, {id:"soul", label:"🕯️ Soul/Folk"}, {id:"jazz", label:"☕ Jazz"}
];

const SOUNDS = [
  {id:"rain", label:"Rain", icon:"🌧️"}, {id:"ocean", label:"Ocean", icon:"🌊"},
  {id:"wind", label:"Forest wind", icon:"🍃"}, {id:"chimes", label:"Wind chimes", icon:"🎐"},
  {id:"om", label:"Om drone", icon:"🕉️"}, {id:"brown", label:"Warm noise", icon:"🤍"}
];

const EXERCISES = [
  {id:"walk10", name:"Sunshine walk", emoji:"🚶", cat:"easy", dur:10, level:"Easy",
   steps:["Put on comfy shoes and step outside.","Walk at a pace where you could still chat.","Notice 3 things you can see, 2 you can hear, 1 you can smell.","Turn back slowly and let your heart settle.","Drink a glass of water when you're in."]},
  {id:"walk20", name:"Longer reset walk", emoji:"🌳", cat:"easy", dur:20, level:"Easy",
   steps:["Choose a route with some greenery if you can.","Walk 10 min out, 10 min back.","With each step out, breathe in; each step back, breathe out.","Let your thoughts pass like clouds — no need to grab them.","End with 3 deep breaths at your door."]},
  {id:"dance5", name:"Joy dance", emoji:"💃", cat:"easy", dur:5, level:"Fun",
   steps:["Play one song you loved as a kid.","Close the door and move however your body wants.","Silly counts double. No audience, no rules.","Finish with one big stretch overhead."]},
  {id:"yoga10", name:"Morning yoga flow", emoji:"🧘‍♀️", cat:"yoga", dur:10, level:"Easy",
   steps:["Cat-cow × 8 breaths.","Downward dog — pedal the feet, 5 breaths.","Rise to standing, fold forward, roll up slowly.","Sun salute × 3, easy pace.","Stand tall, 5 breaths, and thank your body."]},
  {id:"yoga15", name:"Bedtime unwind yoga", emoji:"🌙", cat:"yoga", dur:15, level:"Very easy",
   steps:["Child's pose — 10 slow breaths.","Supine twist each side, 8 breaths.","Butterfly shape, sway gently.","Legs up the wall (or bed) for 3 minutes.","Rest flat, eyes closed, one long exhale × 5."]},
  {id:"stretch8", name:"Desk reset stretch", emoji:"🪑", cat:"yoga", dur:8, level:"Very easy",
   steps:["Roll shoulders back × 10.","Neck tilts, ear toward each shoulder, 5 breaths each.","Standing quad hold, 20 s per leg.","Wrist and ankle circles × 8.","Look at something 6 meters away for 20 seconds (rest your eyes too)."]},
  {id:"strength12", name:"Gentle strength basics", emoji:"💪", cat:"strength", dur:12, level:"Medium",
   steps:["Warm-up: march in place 1 min.","Wall push-ups × 10.","Chair squats × 10 (tap the seat, stand tall).","Glute bridges × 12.","Plank from knees, 3 rounds of 20 s.","Stretch and water."]},
  {id:"balance5", name:"Balance & grounding", emoji:"🌳", cat:"strength", dur:5, level:"Easy",
   steps:["Tree pose 30 s each leg (hold a wall if needed.","Heel-to-toe walk, 10 steps each way.","Slow calf raises × 10.","Close eyes, stand tall 20 s — feel the ground hold you."]},
  {id:"breath5", name:"Box breathing", emoji:"🌬️", cat:"breath", dur:5, level:"Very easy",
   steps:["Sit comfortably, spine tall, hands on lap.","In for 4 counts… hold 4… out 4… hold 4.","Repeat 8 rounds with a soft gaze.","Finish with 3 longer sighs out.","Notice: calmer than 5 minutes ago?"]},
  {id:"grat8", name:"Gratitude stroll", emoji:"🍂", cat:"breath", dur:8, level:"Easy",
   steps:["Walk slowly outside for 5 minutes.","Silently name 5 small good things you spot.","Send one thanks message to someone in your life.","Smile at one human or one cat. Counts either way."]}
];
const WEEK_PLAN = [
  {name:"Gentle start", items:["walk10","stretch8"]},
  {name:"Body wake-up", items:["yoga10","breath5"]},
  {name:"Happy heart", items:["dance5","walk20"]},
  {name:"Strong & steady", items:["strength12"]},
  {name:"Unwind day", items:["balance5","yoga15"]},
  {name:"Soul walk", items:["grat8","breath5"]},
  {name:"Rest & restore", items:["breath5"]}
];

const DEFAULT_REMINDERS = [
  {time:"07:30", icon:"☀️", label:"Morning sunlight + a big glass of water"},
  {time:"08:00", icon:"🥣", label:"Eat a proper breakfast"},
  {time:"10:30", icon:"🧍", label:"Stand up, roll your shoulders, 5 deep breaths"},
  {time:"13:00", icon:"🍲", label:"Lunch break — eat away from your screen"},
  {time:"15:00", icon:"💧", label:"Hydrate check — refill your water"},
  {time:"17:00", icon:"🚶", label:"Time for your walk or workout"},
  {time:"19:30", icon:"🍽️", label:"Dinner — something warm and kind for your body"},
  {time:"21:00", icon:"✍️", label:"Journal 3 lines about your day"},
  {time:"21:45", icon:"📵", label:"Screen curfew — dim the lights"},
  {time:"22:15", icon:"😴", label:"Sleep early — the world can wait until morning"}
];

const SEED_REVIEWS = [
  {name:"Amara 🇳🇬", stars:5, text:"The breathing overlay talked me down from a panic moment at 2am. Genuinely a safe space."},
  {name:"Diego 🇲🇽", stars:5, text:"I picked Jobim in onboarding and the library gets me. Music tab is my evening ritual now."},
  {name:"Mei-Ling 🇹🇼", stars:4, text:"Journal encryption gave me the courage to actually write. Wish the chat had Traditional Chinese soon!"},
  {name:"Farhan 🇵🇰", stars:5, text:"Sage remembered my name and asked about my exam. Felt like a real friend, not a robot."},
  {name:"Sofia 🇧🇷", stars:5, text:"The 10:30pm 'sleep early' nudge changed my whole week. Purple theme is so cosy."},
  {name:"Kwame 🇬🇭", stars:4, text:"World music section is beautiful — never expected to find Vusi Mahlasela in an app."}
];

/* ============================ 3. STATE ============================ */
const $ = s=>document.querySelector(s), $$ = s=>[...document.querySelectorAll(s)];
const LS_KEY = "seren1ty_v1";
let state = null;

function defaultState(){
  return {
    onboarded:false, name:"", lang:"en", goals:[], favs:[], musicOn:true,
    widgets:["clock","water","mood7","quote"], gratitudes:[], water:{d:"",n:0},
    security:{pin:null, salt:null},
    journal:[], moods:[], reminders:[], todayChecks:{}, reviews:[],
    theme:"grove", themeVol:.16,
    a11y:{vr:true, sr:false, cmd:false, rate:.95},
    vision:{zoom:100, mode:"light", cb:"none", dys:false, plain:false, flash:true, focus:false, head:false, viz:true},
    lumen:{on:true, since:Date.now(), moods:[], topics:{}, words:{}, facts:[], events:{chats:0,entries:0,breaths:0}},
    chat:[], streak:{last:"", count:0}, created:Date.now()
  };
}
function load(){ try{ const s = JSON.parse(localStorage.getItem(LS_KEY)); if(s) state = Object.assign(defaultState(), s); }catch(e){} if(!state) state = defaultState(); }
function save(){ localStorage.setItem(LS_KEY, JSON.stringify(state)); }
load(); lang = state.lang || "en";

/* ---------- crypto (PIN-locked journal) ---------- */
let aesKey = null;
const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = s => Uint8Array.from(atob(s), c=>c.charCodeAt(0));
async function sha256hex(str){
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
  return b64(d);
}
async function deriveKey(pin){
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    {name:"PBKDF2", salt:unb64(state.security.salt), iterations:120000, hash:"SHA-256"},
    base, {name:"AES-GCM", length:256}, false, ["encrypt","decrypt"]);
}
async function encText(txt){
  if(!aesKey) return {v:txt, enc:false};
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({name:"AES-GCM", iv}, aesKey, new TextEncoder().encode(txt));
  return {v: b64(iv)+"."+b64(ct), enc:true};
}
async function decText(cell){
  if(!cell.enc) return cell.v;
  if(!aesKey) return "🔒 " + t("locked");
  const [ivp, ctp] = cell.v.split(".");
  const pt = await crypto.subtle.decrypt({name:"AES-GCM", iv:unb64(ivp)}, aesKey, unb64(ctp));
  return new TextDecoder().decode(pt);
}

/* ============================ 4. TOAST / MODAL ============================ */
function toast(msg, icon){
  flashAlert(icon);
  const el = document.createElement("div");
  el.className = "toast"; el.innerHTML = (icon?icon+" ":"") + msg;
  $("#toast-root").appendChild(el);
  if(a11y().sr) sayLoud(msg);
  setTimeout(()=>{ el.style.opacity="0"; el.style.transition="opacity .4s"; setTimeout(()=>el.remove(),400); }, 3200);
}
function openModal(title, html, onMount){
  const root = $("#modal-root");
  $("#modal-box").innerHTML = `<div class="modal-head"><h3>${title}</h3><button class="modal-x">✕</button></div>` + html;
  root.hidden = false;
  $("#modal-box").querySelector(".modal-x").onclick = closeModal;
  root.onclick = e => { if(e.target===root) closeModal(); };
  if(onMount) onMount($("#modal-box"));
}
function closeModal(){ $("#modal-root").hidden = true; $("#modal-box").innerHTML=""; if(stepTimer) clearInterval(stepTimer); }

/* ============================ 5. FLOW: splash → lock → onboarding → app ============================ */
window.addEventListener("DOMContentLoaded", init);
async function init(){
  applyVision();
  try{ if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js"); }catch(e){}
  if(state.musicOn !== false) startTheme();
  document.addEventListener("pointerdown", themeGestureFallback, {passive:true});
  setTimeout(()=>{
    $("#splash").classList.add("fade-out");
    setTimeout(async ()=>{
      $("#splash").remove();
      if(state.security.pin){ showLock(); }
      else if(!state.onboarded){ showOnboarding(); }
      else { enterApp(); }
    }, 650);
  }, 3600);
  const tb = $("#theme-btn");
  if(tb) tb.onclick = (e)=>{
    e.stopPropagation();
    if(state.musicOn === false) state.musicOn = true;
    try{ audioCtx().resume().then(()=>{ startTheme(); tb.hidden = true; }); }catch(err){ showThemeBtn(); }
  };
}
/* browsers block audio until a user gesture — catch it and start gently */
function themeGestureFallback(){
  if(state.musicOn === false) return;
  if(AC && AC.state === "suspended"){
    AC.resume().then(()=>{
      if(!theme || !theme.playing) startTheme(true);
      const b = $("#theme-btn"); if(b) b.hidden = true;
    }).catch(()=>{});
  } else if(!theme || !theme.playing){
    startTheme(true);
  }
}

/* ---------- lock screen ---------- */
let pinBuf = "";
function showLock(){
  $("#lock").hidden = false;
  const pad = $("#numpad-lock");
  pad.innerHTML = "";
  ["1","2","3","4","5","6","7","8","9","⌫","0","✓"].forEach(k=>{
    const b = document.createElement("button"); b.textContent = k;
    b.onclick = ()=>{
      if(k==="⌫") pinBuf = pinBuf.slice(0,-1);
      else if(k==="✓"){ tryUnlock(); return; }
      else if(pinBuf.length<4) pinBuf += k;
      renderPin();
    };
    pad.appendChild(b);
  });
  renderPin();
  $("#forgot-pin").onclick = ()=>{
    openModal("Reset Serenity", `<p style="font-size:.93rem;line-height:1.6">For your privacy, a forgotten PIN <b>cannot be recovered</b> — that's the point of encryption. The only option is to reset the app, which deletes the journal on this device.</p><button class="btn btn-purple" id="do-reset">Reset everything</button>`, box=>{
      box.querySelector("#do-reset").onclick = ()=>{ localStorage.removeItem(LS_KEY); location.reload(); };
    });
  };
}
function renderPin(){ $("#pin-dots").querySelectorAll("i").forEach((d,i)=>d.classList.toggle("on", i<pinBuf.length)); }
async function tryUnlock(){
  const hash = await sha256hex(pinBuf + "|" + state.security.salt);
  if(hash === state.security.pin){
    aesKey = await deriveKey(pinBuf);
    $("#lock").hidden = true;
    if(!state.onboarded) showOnboarding(); else enterApp();
  } else {
    pinBuf = "";
    const dots = $("#pin-dots"); dots.classList.add("shake");
    setTimeout(()=>dots.classList.remove("shake"), 450);
    toast(t("pinWrong"));
  }
}

/* ---------- onboarding (fast, 5 steps) ---------- */
let obStep = 0;
const obData = {name:"", lang:lang, goals:[], favs:[], pin1:""};
function showOnboarding(){ $("#onboarding").hidden = false; renderOb(); }
function renderOb(){
  $("#ob-bar").style.width = ((obStep+1)/6*100)+"%";
  const box = $("#ob-steps");
  if(obStep===0){
    box.innerHTML = `<div class="ob-step">
      <h2>${t("obWelcomeT")}</h2><p class="muted">${t("obWelcomeS")}</p>
      <label style="font-size:.85rem;font-weight:700">${t("obYourName")}</label>
      <input type="text" id="ob-name" style="margin-top:.4rem" value="${obData.name}" maxlength="24">
      <button class="btn btn-purple" id="ob-go">${t("obNext")}</button>
      <button class="link-btn" id="ob-skip">${t("obSkip")}</button></div>`;
    const next = ()=>{ obData.name = ($("#ob-name").value||"").trim(); obStep++; renderOb(); };
    $("#ob-go").onclick = next; $("#ob-skip").onclick = next;
  }
  else if(obStep===1){
    box.innerHTML = `<div class="ob-step"><h2>${t("obLangT")}</h2><p class="muted">${t("obLangS")}</p>
      <div class="lang-grid" id="ob-lang"></div>
      <button class="btn btn-purple" id="ob-go">${t("obNext")}</button></div>`;
    const g = $("#ob-lang");
    LANGS.forEach(l=>{
      const b = document.createElement("button");
      b.innerHTML = `${l.flag} ${l.name}`;
      if(l.code===obData.lang) b.classList.add("on");
      b.onclick = ()=>{ obData.lang = l.code; g.querySelectorAll("button").forEach(x=>x.classList.remove("on")); b.classList.add("on"); };
      g.appendChild(b);
    });
    $("#ob-go").onclick = ()=>{ lang = obData.lang; applyI18n(); obStep++; renderOb(); };
  }
  else if(obStep===2){
    const goals = [["talk","💬",t("goalTalk")],["sleep","😴",t("goalSleep")],["move","🚶",t("goalMove")],
                   ["calm","🌬️",t("goalCalm")],["music","🎵",t("goalMusic")],["write","✍️",t("goalWrite")]];
    box.innerHTML = `<div class="ob-step"><h2>${t("obGoalT")}</h2><p class="muted">${t("obGoalS")}</p>
      <div class="choice-grid">${goals.map(g=>`<button class="choice ${obData.goals.includes(g[0])?'on':''}" data-goal="${g[0]}"><span>${g[1]}</span>${g[2]}</button>`).join("")}</div>
      <button class="btn btn-purple" id="ob-go">${t("obNext")}</button></div>`;
    box.querySelectorAll(".choice").forEach(c=> c.onclick = ()=>{
      const k = c.dataset.goal;
      obData.goals = obData.goals.includes(k) ? obData.goals.filter(x=>x!==k) : [...obData.goals, k];
      c.classList.toggle("on");
    });
    $("#ob-go").onclick = ()=>{ obStep++; renderOb(); };
  }
  else if(obStep===3){
    const picks = ["Ludovico Einaudi","Enya","Joe Hisaishi","A.R. Rahman","Yiruma","Asa","Ali Farka Touré","Jobim","Ólafur Arnalds","Bill Evans","Umm Kulthum","Loreena McKennitt","Kitaro","Astor Piazzolla","Ben&Ben","Nina Simone"];
    box.innerHTML = `<div class="ob-step"><h2>${t("obArtistT")}</h2><p class="muted">${t("obArtistS")}</p>
      <div class="ob-fav-list">${picks.map(n=>{ const a = ARTISTS.find(x=>x.n===n); return a ?
        `<button class="ob-fav ${obData.favs.includes(n)?'on':''}" data-a="${n}">${a.f} <span><b>${a.n}</b><small>${a.c}</small></span></button>`:""; }).join("")}</div>
      <button class="btn btn-purple" id="ob-go">${t("obNext")}</button>
      <button class="link-btn" id="ob-skip">${t("obSkip")}</button></div>`;
    box.querySelectorAll(".ob-fav").forEach(c=> c.onclick = ()=>{
      const n = c.dataset.a;
      obData.favs = obData.favs.includes(n) ? obData.favs.filter(x=>x!==n) : [...obData.favs, n];
      c.classList.toggle("on");
    });
    const next = ()=>{ obStep++; renderOb(); };
    $("#ob-go").onclick = next; $("#ob-skip").onclick = next;
  }
  else if(obStep===4){
    box.innerHTML = `<div class="ob-step"><h2>${t("obPinT")}</h2><p class="muted">${t("obPinS")}</p>
      <input type="password" inputmode="numeric" id="ob-pin1" maxlength="4" placeholder="${t("obPinPh")}">
      <input type="password" inputmode="numeric" id="ob-pin2" maxlength="4" placeholder="${t("obPin2Ph")}">
      <button class="btn btn-purple" id="ob-go">${t("obNext")}</button>
      <button class="link-btn" id="ob-skip">${t("obSkip")}</button></div>`;
    $("#ob-go").onclick = async ()=>{
      const p1 = $("#ob-pin1").value, p2 = $("#ob-pin2").value;
      if(!/^\d{4}$/.test(p1)){ toast("PIN must be exactly 4 digits 🔢"); return; }
      if(p1!==p2){ toast("PINs don't match — try again 💜"); return; }
      state.security.salt = b64(crypto.getRandomValues(new Uint8Array(16)));
      state.security.pin = await sha256hex(p1 + "|" + state.security.salt);
      aesKey = await deriveKey(p1);
      obData.pin1 = "ok";
      toast(t("pinSet")); obStep++; renderOb();
    };
    $("#ob-skip").onclick = ()=>{ obStep++; renderOb(); };
  }
  else {
    box.innerHTML = `<div class="ob-step" style="text-align:center">
      <div style="font-size:3rem">🌸</div><h2>${t("obDoneT")}</h2><p class="muted">${t("obDoneS")}</p>
      <button class="btn btn-purple" id="ob-enter">${t("obEnter")}</button></div>`;
    $("#ob-enter").onclick = ()=>{
      state.onboarded = true;
      if(obData.name) state.name = obData.name;
      state.lang = obData.lang; lang = state.lang;
      state.goals = obData.goals;
      state.favs = obData.favs;
      if(!state.reminders.length) state.reminders = DEFAULT_REMINDERS.map((r,i)=>({id:"r"+i+Date.now(), ...r, enabled:true, firedOn:""}));
      save();
      $("#onboarding").hidden = true;
      enterApp();
    };
  }
}

/* ---------- enter app ---------- */
function enterApp(){
  $("#app").hidden = false;
  applyI18n();
  renderHome(); renderAssistantInit(); renderWellness(); renderMusic(); renderJournal(); renderMore(); renderWidgets();
  startReminderLoop();
  softenTheme();
  goto("home");
  netBind();
  greetFromChat();
}

/* ============================ 6. ROUTER & TABS ============================ */
let currentView = "home";
function goto(view){
  currentView = view;
  $$(".view").forEach(v=> v.classList.toggle("active", v.id==="view-"+view));
  $$("#tabbar .tab").forEach(tb=> tb.classList.toggle("active", tb.dataset.view===view));
  window.scrollTo({top:0, behavior:"smooth"});
  if(view==="assistant"){ $("#chat-input").focus(); koalaShow(); }
  else koalaHide();
  if(view==="home") renderWidgets();
  if(view==="music") setVizActive(true); else vizStop();
  a11yAnnounce(view);
}
$$("#tabbar .tab").forEach(tb => tb.onclick = ()=> goto(tb.dataset.view));
$$("[data-goto]").forEach(el => el.onclick = ()=> goto(el.dataset.goto));

/* ============================ 6b. SAGE 3D KOALA PET — LIFE ENGINE ============================ */
const KOALA_LINES = [
  "🌿 Just here with you.",
  "Take it one slow breath at a time…",
  "You're doing better than you think 💜",
  "*happy koala munch sounds*",
  "I've got you. Lean on me.",
  "Even eucalyptus needs rain to grow. So do you.",
  "No rush. We have all the time in the world. 🐨"
];
const KP = {
  prev:0, raf:0, state:"idle", stateUntil:0, lastAct:Date.now(), asleep:false,
  gz:{x:0,y:0}, gt:{x:0,y:0}, ptrT:0, sacNext:2000,
  bk:{h:0, next:1800, dur:130, dbl:false},
  earL:{t:-1, next:2200}, earR:{t:-1, next:4300},
  tiltZ:0, tiltX:0, droop:0, wide:1,
  y:0, vy:0, sq:0, mouth:0, mT:.1,
  scr:{t:-1, next:12000, side:-1},
  els:null
};
function kInitEls(){
  const q = id=>document.getElementById(id);
  const pet = q("koala-pet");
  KP.els = { pet, stage:pet.querySelector(".koala-stage"), d3:q("koala-3d"),
    body:q("k-body"), head:q("k-head"), face:q("k-face"),
    earL:q("k-ear-l"), earR:q("k-ear-r"), eyeL:q("k-eye-l"), eyeR:q("k-eye-r"),
    lidL:q("k-lid-l"), lidR:q("k-lid-r"), mouth:q("k-mouth-open"), smile:q("k-smile"),
    tongue:q("k-tongue"), armL:q("k-arm-l"), armR:q("k-arm-r"), shadow:q("k-shadow") };
}
function kTick(now){
  KP.raf = requestAnimationFrame(kTick);
  const e = KP.els; if(!e || !e.pet || e.pet.hidden){ KP.prev = now; return; }
  let dt = KP.prev ? Math.max(1, Math.min(60, now-KP.prev)) : 16; KP.prev = now;
  const s = dt/16.67, t = now/1000, D = Date.now();
  if(D > KP.stateUntil) KP.state = "idle";
  const wasAsleep = KP.asleep;
  if(KP.state==="idle" && !wasAsleep && D-KP.lastAct>45000){ KP.asleep = true; koalaBubble("😴 zzz…"); }
  const A = KP.asleep ? 1 : 0;
  // pose targets per mood
  const P = { listen:{z:7,x:-5,w:1.1}, think:{z:-5,x:2,w:1}, talk:{z:1.5,x:-1,w:1.02}, idle:{z:0,x:0,w:1} }[KP.state] || {z:0,x:0,w:1};
  KP.tiltZ += (P.z*(1-A*.8)-KP.tiltZ)*.05*s;
  KP.tiltX += (P.x*(1-A*.8)-KP.tiltX)*.05*s;
  KP.wide  += (P.w-KP.wide)*.05*s;
  KP.droop += (A-KP.droop)*.012*s;
  // gaze: think looks away & up; pointer otherwise; idle saccades
  if(KP.state==="think" && !KP.asleep){ KP.gt.x = -.75; KP.gt.y = -.8; }
  else if(D-KP.ptrT>1600 && !KP.asleep && D>KP.sacNext){
    KP.gt.x = (Math.random()-.5)*.7; KP.gt.y = (Math.random()-.5)*.45;
    KP.sacNext = D + 1300 + Math.random()*2400;
  } else if(KP.asleep){ KP.gt.x = 0; KP.gt.y = .4; }
  KP.gz.x += (KP.gt.x-KP.gz.x)*.06*s;
  KP.gz.y += (KP.gt.y-KP.gz.y)*.06*s;
  // breathing + weight sway
  const per = 3.4 + 2.2*KP.droop, bAmp = .014 + .01*KP.droop;
  const b = Math.sin(t*6.283/per);
  const sw = Math.sin(t*.42), sw2 = Math.sin(t*.27+1.3);
  // blink
  KP.bk.next -= dt;
  if(KP.bk.h>0){
    KP.bk.h += dt;
    if(KP.bk.h>=KP.bk.dur){ KP.bk.h = 0;
      if(!KP.bk.dbl && Math.random()<.18){ KP.bk.dbl = true; KP.bk.next = 80; KP.bk.dur = 150; }
      else { KP.bk.dbl = false; KP.bk.next = 1800+Math.random()*4800; KP.bk.dur = KP.asleep?300:130; } }
  } else if(KP.bk.next<=0){ KP.bk.h = .001; }
  const lidSnap = KP.bk.h>0 ? Math.sin(Math.PI*Math.min(1,KP.bk.h/KP.bk.dur)) : 0;
  const lidH = Math.max(7.5*KP.droop + 1.5*Math.max(0,Math.sin(t*.5))*KP.asleep, lidSnap*(12-6*KP.droop));
  e.lidL.setAttribute("height", lidH.toFixed(2));
  e.lidR.setAttribute("height", lidH.toFixed(2));
  // ears: twitch scheduler + lag toward gaze
  for(const E of [KP.earL, KP.earR]){
    E.next -= dt;
    if(E.t<0 && E.next<=0){ E.t = 0; E.next = 2200+Math.random()*5200; }
    if(E.t>=0){ E.t += dt; if(E.t>420) E.t = -1; }
  }
  if(KP.state==="talk" && Math.random()<.012*s) KP.earL.t = 0;
  const earP = x=> x<0 ? -1 : 1;
  const eAng = E=> (E.t>=0 ? 10*Math.sin(Math.PI*E.t/420)*Math.sin(E.t*.055) : 0) - KP.gz.x*3 + (E===KP.earR?1:-1)*2.2*sw;
  // jump physics
  if(KP.vy || KP.y){
    KP.y += KP.vy*s; KP.vy += .09*s;
    if(KP.y>0){ KP.sq = Math.min(1, Math.abs(KP.vy)*.55); if(Math.abs(KP.vy)>.35){ KP.vy = -KP.vy*.32; KP.y = 0; } else { KP.vy = 0; KP.y = 0; } }
    KP.sq *= Math.pow(.88, s);
  }
  // mouth: talking flap, idle micro-chew
  let mT = KP.asleep ? .05 : .12 + .1*Math.max(0,Math.sin(t*.55));
  if(KP.state==="talk"){ mT = .5 + .4*Math.sin(t*7.6)*Math.sin(t*3.1+.7); }
  KP.mT += (Math.max(.02,mT)-KP.mT)*.2*s;
  if(KP.scr.t<0 && KP.scr.next<=0 && !KP.asleep){ KP.scr.t = 0; KP.scr.side = Math.random()<.5?-1:1; KP.scr.next = 11000+Math.random()*16000; }
  KP.scr.next -= dt;
  let scrAng = 0;
  if(KP.scr.t>=0){ KP.scr.t += dt; const p = KP.scr.t/900;
    if(p>=1){ KP.scr.t = -1; } else { scrAng = 30*Math.sin(Math.PI*p);
      if(p>.3 && p<.7) mT = Math.max(mT, .5+.45*Math.sin(t*12)); } }
  const ry = Math.max(.4, 3.6*Math.min(1,KP.mT));
  // ---- apply ----
  const bsy = (1+b*bAmp)*(1-KP.sq*.07), bsx = (1-b*bAmp*.6)*(1+KP.sq*.09);
  e.body.setAttribute("transform", `translate(${(65+sw*1.1).toFixed(2)} ${(140+KP.sq*2.5).toFixed(2)}) scale(${bsx.toFixed(4)} ${bsy.toFixed(4)}) translate(-65 -140)`);
  const hz = KP.tiltZ + sw2*1.6, hx = 65 + KP.gz.x*1.2 + sw2*1.4, hy = 60 + 3.5*KP.droop + Math.sin(t*.7)*1;
  e.head.setAttribute("transform", `translate(${(KP.gz.x*1.3).toFixed(2)} ${hy.toFixed(2)}) rotate(${hz.toFixed(2)} ${hx.toFixed(2)} ${hy.toFixed(2)})`);
  e.face.setAttribute("transform", `translate(${(KP.gz.x*1.15).toFixed(2)} ${(KP.gz.y*.5).toFixed(2)})`);
  const ew = KP.wide;
  e.eyeL.setAttribute("transform", `translate(${(47-47*ew+KP.gz.x*1.5).toFixed(2)} ${(57-57*ew+KP.gz.y*1.1).toFixed(2)}) scale(${ew.toFixed(3)})`);
  e.eyeR.setAttribute("transform", `translate(${(83-83*ew+KP.gz.x*1.5).toFixed(2)} ${(57-57*ew+KP.gz.y*1.1).toFixed(2)}) scale(${ew.toFixed(3)})`);
  e.earL.setAttribute("transform", `rotate(${eAng(KP.earL).toFixed(2)} 34 55)`);
  e.earR.setAttribute("transform", `rotate(${(-eAng(KP.earR)).toFixed(2)} 96 55)`);
  e.armL.setAttribute("transform", KP.scr.side<0&&KP.scr.t>=0 ? `rotate(${-scrAng.toFixed(2)} 42 92)` : `rotate(${(sw*.8).toFixed(2)} 42 92)`);
  e.armR.setAttribute("transform", KP.scr.side>0&&KP.scr.t>=0 ? `rotate(${scrAng.toFixed(2)} 88 92)` : `rotate(${(-sw*.8).toFixed(2)} 88 92)`);
  e.mouth.setAttribute("ry", ry.toFixed(2));
  e.mouth.setAttribute("rx", (6-Math.min(2,ry*.25)).toFixed(2));
  e.smile.setAttribute("opacity", Math.max(0, 1-ry*1.1).toFixed(2));
  e.tongue.setAttribute("opacity", ry>2.2 ? ".8" : "0");
  e.d3.style.transform = `translateY(${(KP.y*.74 - 2.5*Math.sin(t*.9)).toFixed(2)}px) rotateY(${(11*sw2 + KP.gz.x*6).toFixed(2)}deg) rotateX(${(-2 - KP.gz.y*4 + KP.tiltX).toFixed(2)}deg)`;
  const lift = Math.max(0, -KP.y);
  e.shadow.style.transform = `scaleX(${(1-lift*.008-Math.max(0,b)*.01).toFixed(3)})`;
  e.shadow.style.opacity = Math.max(.22, .5-lift*.009).toFixed(2);
}
kInitEls();
KP.raf = requestAnimationFrame(kTick);
document.addEventListener("pointermove", ev=>{
  const e = KP.els; if(!e || e.pet.hidden) return;
  const r = e.stage.getBoundingClientRect();
  KP.gt.x = Math.max(-1, Math.min(1, (ev.clientX-(r.left+r.width/2))/(r.width*2.4)));
  KP.gt.y = Math.max(-1, Math.min(1, (ev.clientY-(r.top+r.height/2))/(r.height*2.6)));
  KP.ptrT = Date.now();
}, {passive:true});
function koalaShow(){ const p = $("#koala-pet"); if(p){ p.hidden = false; KP.lastAct = Date.now(); } }
function koalaHide(){ const p = $("#koala-pet"); if(p) p.hidden = true; }
function koalaState(cls, ms){
  const p = $("#koala-pet"); if(!p || p.hidden) return;
  KP.lastAct = Date.now();
  if(KP.asleep){ KP.asleep = false; KP.vy = -.8; }
  if(cls==="jump"){ KP.vy = -1.5; KP.state = "idle"; KP.stateUntil = Date.now()+(ms||700); return; }
  KP.state = cls; KP.stateUntil = Date.now()+(ms||1200);
}
function koalaBubble(text){
  const p = $("#koala-pet"); if(!p || p.hidden) return;
  const b = $(".koala-bubble");
  b.textContent = text; b.hidden = false;
  clearTimeout(b._t);
  b._t = setTimeout(()=> b.hidden = true, 3400);
}
const koalaStageEl = document.querySelector(".koala-stage");
if(koalaStageEl) koalaStageEl.addEventListener("click", ()=>{
  koalaState("jump", 760);
  if(Math.random() < .8) koalaBubble(pick(KOALA_LINES));
});

/* ============================ 7. HOME ============================ */
function dayKey(){ return new Date().toISOString().slice(0,10); }
function renderHome(){
  const h = new Date().getHours();
  const hi = h<12 ? t("goodMorning") : h<17 ? t("goodAfternoon") : t("goodEvening");
  $("#hero-greeting").textContent = hi;
  $("#hero-name").textContent = (state.name || "Friend") + " 🌸";
  const idx = (parseInt(dayKey().replace(/-/g,"")) % AFFIRMATIONS.length + AFFIRMATIONS.length) % AFFIRMATIONS.length;
  $("#affirmation-text").textContent = '"' + AFFIRMATIONS[idx] + '"';

  /* mood chips */
  $$("#mood-row button").forEach(b=>{
    b.onclick = ()=>{
      $$("#mood-row button").forEach(x=>x.classList.remove("on"));
      b.classList.add("on");
      state.moods.push({d:dayKey(), m:b.dataset.mood}); save(); renderWidgets();
      $("#top-mood").textContent = b.textContent;
      toast(t("moodSaved"));
      const resp = {great:t("mGreat"),okay:t("mOkay"),meh:t("mMeh"),sad:t("mSad"),anxious:t("mAnxious"),angry:t("mAngry")}[b.dataset.mood];
      setTimeout(()=>{ goto("assistant"); botSay(resp); }, 500);
    };
  });

  renderTodayList(); renderMiniReminders();
}
const TODAY_ITEMS = [
  {id:"walk", k:"dWalk"}, {id:"water", k:"dWater"}, {id:"eat", k:"dEat"},
  {id:"journal", k:"dJournal5"}, {id:"breathe", k:"dBreathe"}, {id:"sleep", k:"dSleep"}
];
function renderTodayList(){
  const list = $("#today-list"); list.innerHTML = "";
  if(!state.todayChecks[dayKey()]) state.todayChecks[dayKey()] = {};
  const done = state.todayChecks[dayKey()];
  TODAY_ITEMS.forEach(it=>{
    const li = document.createElement("li");
    if(done[it.id]) li.classList.add("done");
    li.innerHTML = `<span class="ck">✓</span><span>${t(it.k)}</span>`;
    li.onclick = ()=>{ done[it.id] = !done[it.id]; save(); renderTodayList(); renderWidgets(); if(done[it.id]) toast("Done! One small win 🌟","✨"); };
    list.appendChild(li);
  });
  const n = Object.values(done).filter(Boolean).length;
  $("#today-count").textContent = n + "/" + TODAY_ITEMS.length;
}
function renderMiniReminders(){
  const now = new Date(); const cur = now.getHours()*60+now.getMinutes();
  const up = state.reminders.filter(r=>r.enabled && toMin(r.time) > cur).slice(0,3);
  $("#mini-reminders").innerHTML = up.length ? up.map(r=>
    `<div class="mini-rem"><span>${r.icon} ${r.label}</span><b>${r.time}</b></div>`).join("")
    : `<p class="muted small">🌙 Nothing left for today — rest well.</p>`;
}
$("#mini-go-reminders").onclick = ()=> goto("more");

/* ============================ 7b. HOME WIDGETS ============================ */
const WIDGETS = [
  {id:"clock",  emoji:"🕰️", name:"Clock",        sub:"Time, date & the day's light"},
  {id:"water",  emoji:"💧", name:"Water tracker", sub:"Tap drops to log glasses"},
  {id:"mood7",  emoji:"🌦️", name:"Mood week",     sub:"Your inner weather, 7 days"},
  {id:"grat",   emoji:"🫙", name:"Gratitude jar", sub:"One good thing a day"},
  {id:"quote",  emoji:"✨", name:"Affirmation",   sub:"Today's gem, always near"},
  {id:"breathe",emoji:"🌬️", name:"Breathe",       sub:"One minute of calm"},
  {id:"streak", emoji:"🔥", name:"Streaks",       sub:"Journal & daily wins"},
  {id:"sleepy", emoji:"🌙", name:"Wind-down",     sub:"Time until sleep nudge"}
];
const MOOD_EMOJI = {great:"😄", okay:"🙂", meh:"😐", sad:"😢", anxious:"😰", angry:"😣"};
function waterN(){ return (state.water && state.water.d === dayKey()) ? state.water.n : 0; }
function affirmIdx(){ return parseInt(dayKey().replace(/-/g,""),10) % AFFIRMATIONS.length; }
function untilSleep(){
  const r = state.reminders.find(x=>x.enabled && /sleep|bed/i.test(x.label)) || {time:"22:15"};
  const [h,m] = r.time.split(":").map(Number);
  const now = new Date(); const t = new Date(); t.setHours(h,m,0,0);
  if(t < now) t.setDate(t.getDate()+1);
  const diff = Math.round((t-now)/60000);
  const hh = Math.floor(diff/60), mm = diff%60;
  return "in " + (hh ? hh+"h" : "") + (mm || !hh ? (hh?" ":"")+mm+"m" : "");
}
function widgetBody(w){
  switch(w.id){
    case "clock":{ const d = new Date();
      return `<b>${w.name}</b><div class="w-big">${d.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</div>
        <div class="w-sub">${d.toLocaleDateString([],{weekday:"long",day:"numeric",month:"short"})} · ${d.getHours()<12?"☀️ good morning":d.getHours()<17?"🌤️ good afternoon":"🌙 good evening"}</div>`; }
    case "water":{ const n = waterN();
      return `<b>${w.name}</b><div class="w-glasses">${Array.from({length:8},(_,i)=>`<span class="${i<n?"on":""}">💧</span>`).join("")}</div>
        <div class="w-sub">${n}/8 today — tap a drop</div>`; }
    case "mood7":{ let dots = "";
      for(let i=6;i>=0;i--){
        const dk = new Date(Date.now()-i*86400000).toISOString().slice(0,10);
        const rec = [...state.moods].reverse().find(mm=>mm.d===dk);
        dots += `<i>${rec ? (MOOD_EMOJI[rec.m]||"·") : "·"}</i>`;
      }
      return `<b>${w.name}</b><div class="w-dots">${dots}</div><div class="w-sub">this week's weather inside</div>`; }
    case "grat":{ const g = state.gratitudes||[]; const last = g[0];
      return `<b>${w.name}</b><div class="w-big">🫙 ${g.length}</div>
        ${last ? `<div class="wgrat">"${esc(last.text)}"</div>` : `<div class="w-sub">nothing yet — add one good thing</div>`}
        <button class="w-act">+ add</button>`; }
    case "quote":
      return `<b>${w.name}</b><div class="wgrat">"${AFFIRMATIONS[affirmIdx()]}"</div>`;
    case "breathe":
      return `<b>${w.name}</b><div class="w-big">🌬️ in… hold… out</div><div class="w-sub">calm in one minute</div><button class="w-act">start</button>`;
    case "streak":{ const done = Object.values(state.todayChecks[dayKey()]||{}).filter(Boolean).length;
      return `<b>${w.name}</b><div class="w-big">🔥 ${state.streak.count} &nbsp;·&nbsp; ✓ ${done}/6</div><div class="w-sub">journal days & daily wins</div>`; }
    case "sleepy":
      return `<b>${w.name}</b><div class="w-big">🌙 ${untilSleep()}</div><div class="w-sub">until your wind-down nudge</div>`;
  }
  return "";
}
function renderWidgets(){
  const zone = $("#widget-zone"); if(!zone) return;
  zone.innerHTML = "";
  (state.widgets||[]).forEach(id=>{
    const w = WIDGETS.find(x=>x.id===id); if(!w) return;
    const card = document.createElement("div");
    card.className = "widget"; card.dataset.emoji = w.emoji;
    card.innerHTML = widgetBody(w);
    zone.appendChild(card);
    if(w.id==="water"){
      card.querySelectorAll(".w-glasses span").forEach((s,i)=> s.onclick = ()=>{
        if(!state.water || state.water.d !== dayKey()) state.water = {d:dayKey(), n:0};
        state.water.n = (state.water.n === i+1) ? i : i+1;
        save(); renderWidgets();
        if(state.water.n === 8) toast("8 glasses! Your body says thank you 💧","💧");
      });
    }
    if(w.id==="breathe") card.querySelector(".w-act").onclick = startBreathing;
    if(w.id==="grat")   card.querySelector(".w-act").onclick = openGrat;
  });
}
function openGrat(){
  openModal("🫙 Gratitude jar",
    `<textarea id="g-txt" rows="3" placeholder="One good thing about today…" style="width:100%;border:2px solid var(--purple-100);border-radius:14px;padding:.75rem;outline:none"></textarea>
     <button class="btn btn-purple" id="g-save">Add to the jar</button>`,
  box=>{
    box.querySelector("#g-save").onclick = ()=>{
      const v = box.querySelector("#g-txt").value.trim(); if(!v){ toast("Even tiny counts 🌱","🫙"); return; }
      state.gratitudes.unshift({d:dayKey(), text:v});
      if(state.gratitudes.length>50) state.gratitudes.pop();
      save(); closeModal(); renderWidgets(); toast("Penny for the jar 🫙","✨");
    };
  });
}
$("#btn-widgets").onclick = ()=>{
  openModal("🧩 Widgets — add or remove",
    WIDGETS.map(w=>`<div class="widget-modal-row"><div class="wm-l"><span style="font-size:1.4rem">${w.emoji}</span>
      <div><b>${w.name}</b><small>${w.sub}</small></div></div>
      <span class="switch ${state.widgets.includes(w.id)?"on":""}" data-w="${w.id}"></span></div>`).join(""),
  box=>{
    box.querySelectorAll(".switch").forEach(sw=> sw.onclick = ()=>{
      const id = sw.dataset.w;
      state.widgets = state.widgets.includes(id) ? state.widgets.filter(x=>x!==id) : [...state.widgets, id];
      save(); sw.classList.toggle("on"); renderWidgets();
    });
  });
};

/* ============================ 8. SAGE — the AI assistant ============================ */
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function esc(s){ return s.replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }

function renderAssistantInit(){
  $("#chat-form").onsubmit = e=>{ e.preventDefault(); userSend($("#chat-input").value); };
  initVoice();
  if(!state.chat.length){
    state.chat.push({who:"bot", text:welcomeMsg()}); save();
  }
  state.chat.forEach(m=> appendMsg(m.who, m.text, false));
  renderQuickPrompts();
}
function welcomeMsg(){
  const nm = state.name ? ", " + state.name : "";
  const micTip = SRc ? "\n🎙️ No mood to type? Tap the mic and just talk — I'll answer out loud too." : "";
  return pick([
    `Hello${nm} 🌸 I'm Sage, your wise koala. Whatever is sitting heavy on your chest today — big or small — you can set it down here. How are you arriving today?${micTip}`,
    `Hi${nm} 💜 I'm so glad you came. There's no script here: vent, cry, wonder, or just say hello. What's on your mind?${micTip}`,
    `Welcome${nm} 🕊️ This is your space. I'll listen without judgement and I'll never rush you — us koalas sleep twenty hours a day, we know a thing or two about taking life slowly. Where shall we begin?${micTip}`
  ]);
}
function greetFromChat(){ setTimeout(()=>{ if(currentView==="assistant"){ scrollChat(); } }, 100); }
function renderQuickPrompts(){
  const qp = ["I feel overwhelmed 😔","Give me a affirmation ✨","I can't sleep 🌙","Suggest some calm music 🎵","What should I eat today? 🍲","Help me breathe 🌬️","I'm proud of something small 🌱"];
  $("#quick-prompts").innerHTML = qp.map(q=>`<button class="qp">${q}</button>`).join("");
  $("#quick-prompts").querySelectorAll(".qp").forEach(b=> b.onclick = ()=> userSend(b.textContent));
}
function appendMsg(who, text, store=true){
  if(who==="bot" && state.vision && state.vision.plain) text = plainText(text);
  const div = document.createElement("div");
  div.className = "msg " + (who==="me" ? "me" : "bot");
  div.textContent = text;
  $("#chat-log").appendChild(div);
  scrollChat();
  if(store){ state.chat.push({who, text}); if(state.chat.length>80) state.chat.shift(); save(); }
  if(who==="bot" && store) koalaState("talk", 1800);
  if(who==="bot") speakOut(text);
}
function scrollChat(){ const l=$("#chat-log"); l.scrollTop = l.scrollHeight; }
function botSay(text){ appendMsg("bot", text); }

function userSend(text){
  text = (text||"").trim(); if(!text) return;
  appendMsg("me", text);
  koalaState("listen", 900);
  $("#chat-input").value = "";
  const typing = document.createElement("div");
  typing.className = "typing"; typing.innerHTML = "<i></i><i></i><i></i>";
  $("#chat-log").appendChild(typing); scrollChat();
  const thinkMs = 700 + Math.random()*700;
  setTimeout(()=>{ koalaState("think", thinkMs + 250); if(Math.random()<.35) koalaBubble("🌿 thinking…"); }, 150);
  setTimeout(()=>{ typing.remove(); botSay(sageRespond(text)); }, thinkMs);
}

/* ---------- voice mode (speech in + speech out) ---------- */
const SR_LANG = {en:"en-US", es:"es-ES", fr:"fr-FR", pt:"pt-BR", hi:"hi-IN", ar:"ar-SA", zh:"zh-CN"};
const SRc = window.SpeechRecognition || window.webkitSpeechRecognition || null;
let recog = null, voiceOn = false;
function initVoice(){
  const btn = $("#btn-voice");
  if(!SRc){ btn.classList.add("mic-disabled"); }
  btn.onclick = toggleVoice;
  if("speechSynthesis" in window){
    pickVoice();
    speechSynthesis.onvoiceschanged = pickVoice;
  }
}
function pickVoice(){
  if(!("speechSynthesis" in window)) return;
  const want = SR_LANG[lang] || "en-US";
  const vs = speechSynthesis.getVoices();
  voiceChosen = vs.find(v=>v.lang===want) || vs.find(v=>v.lang && v.lang.startsWith(want.slice(0,2)))
             || vs.find(v=>v.lang && v.lang.startsWith("en")) || null;
}
let voiceChosen = null;
function toggleVoice(){
  const btn = $("#btn-voice");
  if(!SRc){ toast(t("voiceUnsupported")); if(!("speechSynthesis" in window)) return; }
  voiceOn = !voiceOn;
  btn.classList.toggle("on", voiceOn);
  if(voiceOn){ toast(t("voiceOn")); if(SRc) startListening(); }
  else { stopListening(); if("speechSynthesis" in window) speechSynthesis.cancel(); toast(t("voiceOff")); }
}
function startListening(){
  if(!SRc || recog) return;
  recog = new SRc();
  recog.lang = SR_LANG[lang] || "en-US";
  recog.continuous = false;
  recog.interimResults = true;
  recog.maxAlternatives = 1;
  recog.onstart = ()=> $("#btn-voice").classList.add("listening");
  recog.onresult = e => {
    let interim = "", final = "";
    for(let i=0;i<e.results.length;i++){
      const r = e.results[i];
      if(r.isFinal) final += r[0].transcript; else interim += r[0].transcript;
    }
    $("#chat-input").value = final || interim;
    if(final.trim()){ const f = final.trim(); $("#chat-input").value = ""; userSend(f); }
  };
  recog.onerror = ev => {
    if(ev.error==="not-allowed" || ev.error==="service-not-allowed"){
      voiceOn = false;
      $("#btn-voice").classList.remove("on","listening");
      toast("Microphone permission is needed to talk 🎙️");
    }
  };
  recog.onend = ()=>{
    $("#btn-voice").classList.remove("listening");
    if(voiceOn){ recog = null; setTimeout(()=>{ if(voiceOn) startListening(); }, 350); }
  };
  try{ recog.start(); }catch(e){}
}
function stopListening(){
  if(recog){ const r = recog; recog = null; try{ r.onend = null; r.abort(); }catch(e){} }
  const b = $("#btn-voice"); if(b) b.classList.remove("listening");
}
function speakOut(text){
  if(!("speechSynthesis" in window)) return;
  if(!voiceOn && !a11y().vr) return;
  speechSynthesis.cancel();
  const clean = text.replace(/[\p{Extended_Pictographic}]/gu, "").replace(/\s+/g," ").trim().slice(0,640);
  if(!clean) return;
  const u = new SpeechSynthesisUtterance(clean);
  if(voiceChosen) u.voice = voiceChosen;
  u.lang = voiceChosen ? voiceChosen.lang : (SR_LANG[lang] || "en-US");
  u.rate = a11y().rate || .95; u.pitch = 1.05;
  speechSynthesis.speak(u);
}

/* ---- the wisdom engine ---- */
function sageRespond(raw){
  const s = raw.toLowerCase();
  const nm = state.name ? " " + state.name : "";

  /* reminders the user asks Sage to create */
  if(/\bremind me\b/i.test(s)){
    const abs = s.match(/remind me (?:to )?(.+?)\s+(?:at|by)\s+(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\b/i);
    const rel = s.match(/remind me (?:to )?(.+?)\s+in\s+(\d+)\s*(minutes?|mins?|min|hours?|hrs?)\b/i);
    const generic = s.match(/remind me (?:to )?(.+)/i);
    const what = ((abs && abs[1]) || (rel && rel[1]) || (generic ? generic[1] : "") || "").trim().replace(/[.!?]$/,"");
    let when = null;
    if(rel){
      const n = parseInt(rel[2]); const hrs = /hour|hr/.test(rel[3]);
      const target = new Date(Date.now() + (hrs ? n*60 : n)*60000);
      when = String(target.getHours()).padStart(2,"0")+":"+String(target.getMinutes()).padStart(2,"0");
    } else if(abs && abs[2]){
      let h = parseInt(abs[2]); const mm = abs[3]||"00";
      if(abs[4] && abs[4].toLowerCase()==="pm" && h<12) h+=12;
      if(abs[4] && abs[4].toLowerCase()==="am" && h===12) h=0;
      if(!abs[4]){ const now = new Date(); if(h < now.getHours()) h += 24; }
      when = String(h%24).padStart(2,"0")+":"+mm;
    }
    if(when){
      state.reminders.push({id:"s"+Date.now(), time:when, icon:"🐨", label:what.charAt(0).toUpperCase()+what.slice(1), enabled:true, firedOn:""});
      save(); renderMore(); renderMiniReminders();
      return `Done${nm} ⏰ I've set a reminder for ${when}: "${what}". I'll nudge you when the time comes — and I'm quietly proud of you for taking care of yourself.`;
    }
    return `I'd love to set that up${nm} — what time works for "${what}"? Try something like "remind me to stretch at 4pm".`;
  }

  /* crisis first */
  if(/(kill(ing)? (myself|my ?self)|end my ?(life|it all)|ending it all|want(ed)? to end it|suicid|want to die|no reason to live|better off dead|hurt myself|self[- ]?harm|cut myself)/.test(s)){
    return `${nm?state.name+", ":""}thank you for trusting me with this. What you're feeling is real pain — and pain this heavy should not be carried alone, and it doesn't have to be forever.\n\nPlease reach a human right now who can stay with you:\n🌍 findahelpline.com — free, confidential helplines in your language and country\n📞 Or your local emergency number.\n\nI'm still right here with you. Can you do one thing for me: drink a glass of water while you find that number? You matter — to me in this little corner of the world, and to people who haven't had the chance to meet you yet.`;
  }

  lumTrack(raw, s);
  return sgLive(raw, s, nm);
}

/* ==================== 8b. SAGE LIVE — parses, remembers, composes ==================== */
const SGX = {
STOP: new Set(("a an the and or but if then than so as at in on of to for with without by from into onto it its " +
"this that these those i me my mine we our us you your yours he him his she her they them their " +
"is are was were be been being am do does did doing have has had having will would can could shall " +
"should may might must not no yes just really very quite rather too also only even still yet already " +
"about above after again against all any because before below between both each few more most other " +
"some such nor own same than till until what when where which who whom why how there here going " +
"got get thing things stuff kind lot bit kinda wanna yeah okay ok please thanks much ever never " +
"always sometimes usually today tonight right know feel felt like one two make take time").split(/\s+/)),

LEX: [
 {cat:"sad",      words:["sad","depressed","depression","unhappy","hopeless","miserable","cry","crying","tears","sobbing","heartbroken","gloomy","despair","awful","terrible","horrible","misery","broken","feeling low","blue","devastated"]},
 {cat:"anxious",  words:["anxious","anxiety","panic","panicking","worried","worry","nervous","scared","afraid","terrified","overwhelmed","overwhelm","stressed","stress","dread","restless","on edge","racing thoughts","freaking out"]},
 {cat:"angry",    words:["angry","furious","mad at","fuming","rage","irritated","annoyed","frustrated","frustration","betrayed","unfair","i hate","resentment","pissed","fed up","livid"]},
 {cat:"lonely",   words:["lonely","alone","isolated","nobody","no one","left out","forgotten","unloved","invisible","abandoned","ignored","no friends"]},
 {cat:"ashamed",  words:["guilty","guilt","ashamed","shame","embarrassed","humiliated","stupid","worthless","useless","failure","burden","ugly","not enough","hate myself","selfish","bad person","disgusting"]},
 {cat:"tired",    words:["tired","exhausted","drained","burnout","burnt out","no energy","fatigue","worn out","spent","can't keep going","cant keep going"]},
 {cat:"numb",     words:["numb","blank","flat","dead inside","disconnected","detached","hollow","don't feel anything","dont feel anything","not feel anything","nothing matters"]},
 {cat:"confused", words:["confused","so lost","unsure","uncertain","indecisive","torn","stuck","paralyzed","paralysed","can't decide","cant decide","don't know what to","dont know what to"]},
 {cat:"sleepless",words:["can't sleep","cant sleep","insomnia","still awake","didn't sleep","didnt sleep","up all night","tossing","nightmares","bad sleep","sleep is broken","barely slept"]},
 {cat:"grief",    words:["grief","grieving","died","passed away","funeral","i miss him","i miss her","i miss them","mourning","loss of my"]},
 {cat:"hopeful",  words:["hopeful","getting better","improving","healing","grateful","thankful","happy","glad","joy","excited","proud","calm","peaceful","relieved","optimistic","good news","accomplished","i did it","made it","feel better","feeling better","a bit better","lighter","less bad","not as bad","happier","hopeful again","i feel ok","i feel okay","im ok","im okay","i am ok","i am okay"]},
 {cat:"loved",    words:["loved","cared about","supported","appreciated","understood","felt seen","connected","thank you","thanks sage","someone noticed"]}
],

TOPICS: [
 ["work",     /\b(job|works?|boss|office|career|shift|deadline|meeting|colleagues?|interview|fired|manager|clients?|promotion|project)\b/],
 ["school",   /\b(school|exams?|tests?|stud(y|ying)|college|university|homework|assignment|grades?|teachers?|classes|semester|thesis|revision)\b/],
 ["family",   /\b(mom|mum|mother|dad|father|parents?|sisters?|brothers?|family|aunt|uncle|cousin|grandma|grandpa|sons?|daughters?)\b/],
 ["partner",  /\b(boyfriend|girlfriend|husband|wife|partner|marriage|divorce|dating|crush|relationship|spouse|my ex|broke up)\b/],
 ["friends",  /\b(friends?|bestie|mates?|buddy|roommate|group chat|crew)\b/],
 ["health",   /\b(sick|ill|illness|doctors?|hospital|pain|hurts?|medication|meds|therapy|therapist|psychiatrist|diagnosis|chronic|migraine)\b/],
 ["money",    /\b(money|broke|rent|bills?|debt|afford|loans?|salary|finances|eviction)\b/],
 ["sleep",    /\b(sleep|sleeping|asleep|bed|insomnia|nightmares?|awake|midnight|[34]am)\b/],
 ["future",   /\b(future|tomorrow|next year|plans?|goals?|dreams?|purpose|meaning|meaningless|wasted|falling behind)\b/],
 ["selfimage",/\b(weight|fat|ugly|looks|appearance|mirror|skin|hair|body image)\b/],
 ["food",     /\b(eat|eating|food|meals?|appetite|hunger|hungry|cook|cooking|skipped|snack)\b/],
 ["hobbies",  /\b(draw|drawing|paint|painting|songs?|music|games?|gaming|books?|reading|write|writing|sing|singing|dance|piano|guitar)\b/]
],

KNOW: {
 "depression": "Depression is more than sadness — it's a persistent low that colours sleep, appetite, energy and focus for weeks, and it's an illness, not a character flaw. It's also one of the most treatable conditions there is: therapy, routine, movement and sometimes medication all genuinely work. What made you want to understand it today?",
 "anxiety": "Anxiety is your body's alarm firing without a fire — racing heart, dread, endless what-ifs. It's protective, not broken. It shrinks when you stop arguing with the thoughts and calm the body first: long exhales, grounding, naming the fear out loud. Want to try one of those together now?",
 "therapy": "Therapy is a skilled, neutral witness for your inner life. CBT works on thought patterns; talk therapy on roots and relationships. You don't need to be 'bad enough' to go — 'curious about myself' is reason enough. What's making it feel far away: cost, finding someone, or the first message?",
 "panic attack": "A panic attack peaks within about ten minutes — frightening, but not dangerous; nobody has ever died from one. Long exhales, cold water on the wrists, and the 5-4-3-2-1 senses game all help. The trick is riding it like a wave instead of fighting it. Want me to open the breathing circle?",
 "ptsd": "PTSD is what happens when a terrifying experience stays stuck in the nervous system — flashbacks, hypervigilance, avoiding anything that reminds you. It's treatable: EMDR and trauma-focused therapy do real work. You're not damaged by it, you're injured — and injuries heal with the right care. Was it a memory that surfaced today?",
 "burnout": "Burnout is chronic stress that emptied the tank — cynicism, exhaustion, feeling ineffective about things you once cared about. It responds to rest and changed boundaries far better than to willpower. It's an environment signal, not a you-failure. Which part feels most emptied: the energy, the caring, or the hope?",
 "dopamine": "Dopamine is the seeking chemical — it spikes before a reward, which is why scrolling hijacks you and starting a task feels impossible. Low-effort wins (a walk, a made bed, sunlight) rebuild its baseline. Want the two-minute version of the thing you've been avoiding?",
 "serotonin": "Serotonin is your mood stabiliser — sunlight, rhythm (regular sleep and meals), movement and feeling valued all feed it. Depression depletes it; routine refills it slowly. That's why this app nudges you about walks and meals: it's pharmacology by other means. Which rhythm feels most broken lately?",
 "mindfulness": "Mindfulness means noticing the present without judging it — standing by the river watching thoughts float past instead of drowning in them. Two honest minutes of watching your breath counts as practice. Catching the wander is the rep, not the failure. Want a tiny one together?",
 "meditation": "Meditation is reps of returning attention — the mind wanders, you notice, you come back. Every 'failure' is actually one successful rep. Start with three quiet minutes guided by the breathing circle here. What pulls you out of stillness: noise, thoughts, or restlessness?",
 "cbt": "CBT catches the automatic thoughts driving feelings — like 'everyone would be better off without me' — and interrogates them as evidence rather than facts. It's practical and learnable. Want me to walk you through one thought right now, the CBT way?",
 "trauma": "Trauma is what an experience does to your nervous system when it overwhelms your capacity to cope — and it leaves real, measurable traces. It's not weakness; it's a normal response to an abnormal event. Specialised therapy helps enormously. Did something today brush against it?",
 "adhd": "ADHD is an interest-based nervous system — attention follows urgency, novelty and challenge rather than importance. It makes starting boring tasks feel physically heavy, which is why 'just try harder' never works. Tiny visible steps, body-doubling and the five-minute rule do. What task is winning right now?",
 "procrastination": "Procrastination is usually emotion management, not laziness — you're avoiding the feeling a task brings, not the task itself. Shrink it until the feeling is bearable: the first two minutes only. What's the thing you've been circling?",
 "insomnia": "Insomnia often feeds on the effort of trying. The counterintuitive fix: if you're awake past twenty minutes, get out of bed, sit dim and bored, return only when drowsy — it retrains the bed-as-alert association. Low lights and a journal brain-dump help too. Want me to set a 21:45 wind-down reminder?",
 "grief": "Grief isn't a problem to solve; it's love with nowhere to go, and it arrives in waves rather than stages. There's no correct timeline. The people who hurt most are the ones who loved most — and that's you. Do you want to tell me about them?",
 "self-esteem": "Self-esteem isn't a declaration you make once; it's a record you accumulate from kept promises to yourself. Which is why tiny wins matter more than affirmations alone — evidence beats slogans. What's one promise you kept this week?",
 "dbt": "DBT — dialectical behaviour therapy, built by Marsha Linehan — mixes acceptance ('you're doing fine as you are') with change ('and here's the skill for the next ten minutes'). Its toolkits: distress tolerance, mindfulness, emotion regulation, and interpersonal effectiveness. It was designed for feelings that hit like tsunamis — and it teaches surfing. Which part of you runs hottest: the panic, the rage, or the emptiness?",
 "grounding": "Grounding is pulling your mind back into the present via the senses when it's spinning in the future — the DBT classic is 5-4-3-2-1: five things you see, four you feel, three you hear, two you smell, one you taste. It works because the alarm system can't scream in two time zones at once. Want to run one right now, together?",
 "behavioral activation": "Behavioral activation is the depression treatment that doesn't wait for motivation: you schedule tiny, concrete, doable actions — sunlight, a dish, a text — and let the doing manufacture the feeling, in reverse order from how depression whispers. It's as evidence-backed as medication for mild-to-moderate depression. Want me to help you pick today's embarrassingly small one?",
 "cognitive distortion": "Cognitive distortions are the mind's systematic exaggerations — all-or-nothing thinking, mind-reading, catastrophising, labelling yourself. Aaron Beck mapped them, and the fix isn't arguing with them or drowning in them: it's writing the thought down, putting it on trial with evidence, and letting a truer sentence replace it. Which distortion do you suspect is running today?",
 "acceptance and commitment": "ACT — acceptance and commitment therapy, from Steven Hayes — says the goal isn't fewer difficult thoughts but a different relationship with them: you're the sky, thoughts are weather, and you take the painful ones with you while walking toward what you value. Struggle is optional; direction isn't. What would you do today if the thought came along quietly, unpaid?",
 "somatic": "Somatic therapy starts from van der Kolk's finding that trauma and stress live in the body — breath, jaw, shoulders, gut — not just in thoughts. The work is noticing sensation before story: where does it sit, what shape, what temperature? Movement, cold water, long exhales and shaking genuinely process what talking can't reach. Where in your body is today living right now?"
},

OPENERS: {
 sad: ["{q} — and I'm not going to hurry you past that.", "Thank you for saying it plainly. \"{q}\" — I heard every word.", "\"{q}\" — that's a heavy sentence to be carrying around all by yourself."],
 anxious: ["Okay. \"{q}\" — let's take the volume down a notch before we decide anything.", "\"{q}\" — and your chest has been doing the physical work of that thought all day, hasn't it.", "Your alarm is ringing, and it's loud. \"{q}\" — we'll look at it together, not fight it."],
 angry: ["\"{q}\" — and honestly, some of that anger sounds like it has good reason to exist.", "\"{q}\". I'm not going to tell you to calm down. Something crossed a line.", "Anger that sharp usually guards something tender. \"{q}\" — what did it cost you?"],
 lonely: ["\"{q}\" — that kind of alone is a specific, brutal weight.", "\"{q}\". Being surrounded by people and still unseen counts as loneliness too.", "\"{q}\" — and you reached out here anyway, which tells me something stubborn and alive in you."],
 ashamed: ["\"{q}\" — and notice: you just told the truth about it. That takes more courage than most people manage in a year.", "\"{q}\" — the version you're telling yourself is the prosecution's case, not the whole trial.", "Say it back to me in your kindest-possible words, not your cruelest ones. \"{q}\"."],
 tired: ["\"{q}\" — the kind of tired that sleep doesn't actually fix, right?", "\"{q}\". You've been spending reserves nobody ever topped back up.", "That's not laziness. \"{q}\" — that's a system running on empty and still trying."],
 numb: ["\"{q}\" — the nothing that can hurt more than feeling something.", "\"{q}\". Numbness is the heart's circuit breaker, not its absence.", "\"{q}\" — protection, not failure. Feeling comes back online."],
 sleepless: ["3am is a famously dishonest hour. \"{q}\".", "\"{q}\" — and night minds are expert forgers; they sign things as truth that morning would retract.", "\"{q}\". Let's get the thoughts out of the bed and onto paper."],
 grief: ["I'm so sorry. \"{q}\".", "\"{q}\" — and there's no wrong way to be carrying this, and no wrong length of time.", "Say their name, if you want. \"{q}\" — I'd be honoured to hear about them."],
 confused: ["\"{q}\" — being unsure might mean you're seeing it more clearly, not less.", "\"{q}\". Let's not decide anything yet — let's just sort the pieces out loud.", "\"{q}\" — when two true things pull opposite ways, the pulling is the honest part."],
 hopeful: ["Now that — I'll sit with for a second. \"{q}\".", "\"{q}\" — and you said it out loud instead of waiting for the other shoe. That's a muscle growing.", "\"{q}\". Good. Tell me the whole shape of it; I want details."],
 loved: ["\"{q}\" — being genuinely seen by someone is not a small thing.", "\"{q}\" — connection is the actual medicine here, and you took a dose."]
},

CORE: {
 sad: ["here's what low moods always insist: that this grey is permanent. It isn't. Mood is weather, not climate — and you've outlasted every storm before this one.", "you don't have to justify it, and you don't have to fix it today. Sadness loses weight the moment it's witnessed, and right now it is.", "what often sits underneath the sadness is an unmet need — rest, softness, or being taken seriously. No pressure to name it yet; we can just sit here first."],
 anxious: ["your nervous system is running a fire drill with no fire. Exhausting, and not weakness — it's protection turned up too loud.", "anxiety lives in futures that haven't happened; the body only lives in right now. Long exhales are the bridge back.", "waves peak, then fall. Every single one so far — including the ones you survived before you ever met me."],
 angry: ["anger is information, not a flaw. It shows up wherever a boundary got crossed or something you care about got hurt. What is yours protecting?", "you're allowed to be furious here. Fire needs a chimney, not a cage — give me the unfiltered version, no editing.", "under most anger sits something softer: hurt, fear, or plain exhaustion. No rush to find it. Just notice if anything gentler lives underneath."],
 lonely: ["loneliness doesn't mean you're unlovable — it means you're built for connection, an excellent design with a very unpleasant warning light.", "one small bridge today beats one perfect friendship someday. A single message to a single human counts as engineering.", "and meanwhile: you're talking to me, and I'm genuinely glad it's you. That isn't nothing."],
 ashamed: ["that voice is a prosecutor, not a judge. It hides evidence, edits your history, and never gets cross-examined. So let's cross-examine it.", "you are not your worst moment. You're the person describing it honestly — those are two different people, and the second is braver.", "if your dearest friend confessed exactly this about themselves, would you speak to them the way you speak to you?"],
 tired: ["rest isn't a reward you have to earn. Mind-tired and body-tired both count, and yours is valid even on days you can't explain it.", "how long have you been strong for everyone else? Tanks run dry no matter how skilfully someone drives.", "permission granted for the minimum today. The important things can wait an hour — most of them can wait a week."],
 numb: ["numbness is usually the mind tripping its breaker — too much current, so it shuts. Protection, not damage. Feeling returns.", "blank can weigh more than sad. I won't panic you out of it; we can stand in the quiet until colour sneaks back in.", "tiny physical things often reach numbness before big feelings do — a cold glass, one song, sun on closed eyes. Anything land at all lately?"],
 sleepless: ["night thoughts are fog, not facts. The move is getting them onto paper so the pillow isn't the one holding them.", "chasing sleep is the one chase that fails — lying still with no goal is usually what wins. Your body wants to sleep; let it.", "if sleepless nights keep stacking up, please loop in a doctor too. That's genuinely fixable, and you deserve rest."],
 grief: ["there's no schedule for this. Missing them this much is what loving them this much costs — it proves your heart works exactly as designed.", "you don't have to move on today. You only have to keep breathing, and you're already doing that.", "grief arrives in waves rather than stages, and the part nobody warns you about: the waves get farther apart, not necessarily smaller."],
 confused: ["being lost is uncomfortable, but it's also the honest place — right before a map gets redrawn. Let's name what we can actually see.", "confusion often means two true things are in conflict. Which two voices are arguing in your head right now?", "you don't owe anyone a decision today, including yourself. We can leave it open and look at it with fresh light."],
 hopeful: ["there it is. Notice you said it out loud rather than waiting for it to wear off — that's how good gets written into your story.", "wins this small start momentum. Whatever made it happen, it came partly from you, even if it feels like luck.", "hold this one a moment longer — you earned it, and I'm taking notes on what helped."],
 loved: ["that's what we're made for. Being cared about isn't a fluke — it's evidence of something you put out into people first.", "and you noticed it, and named it. Noticing good is a muscle, and yours is visibly getting stronger.", "who gets the credit? Tell me exactly what they did — details make the memory stick."]
},

CATQ: {
 sad: ["What flavour is today's — the tired kind, the heavy kind, or the crying kind?", "Has today been worse than usual, or is the whole week stacking up?", "Where does it land first in your body when it hits — chest, head, or limbs?"],
 anxious: ["What's the loudest worry right now, in one sentence?", "Did something set it off today, or did it arrive completely uninvited?", "Is it the racing-thoughts kind or the can't-breathe kind?"],
 angry: ["Who or what gets the version you'd never say out loud at work? Say it here.", "Is this anger about today, or an older wound that today pressed on?"],
 lonely: ["Who's the first person you'd text if you were certain they'd answer warmly?", "Are you alone alone, or surrounded by people yet unseen by them?"],
 ashamed: ["How long have you been carrying that particular sentence about yourself?", "What would it take — realistically — for you to forgive yourself even 10% of the way?"],
 tired: ["When did you last sleep properly, and when did you last eat something real?", "What would a genuinely no-guilt version of today's rest look like for you?"],
 numb: ["Was there a rough day this started, even roughly speaking?", "Does anything still sneak a feeling through — a song, an animal, a person?"],
 confused: ["What's the actual decision you feel stuck on?", "If the safest option vanished tomorrow, which way would you want to go?"],
 sleepless: ["What usually keeps you up — the racing thoughts, or just being wired?", "What does your last hour before bed genuinely look like right now?"],
 grief: ["What's one small, ordinary thing about them you'd give anything to repeat?", "Who in your life knows you're still carrying this?"],
 hopeful: ["What tipped it — something that happened, or something you actually did?", "What made that possible today? I want the ingredients."],
 loved: ["Who made you feel seen, and what did they do exactly?", "How does it feel to let that in — easy, or strange and unfamiliar?"],
 angryb: ["What would a fair outcome even look like here?", "Who could you say this to without it exploding into a fight?"],
 open: ["Say more about that — what's it actually been like for you?", "What's sitting underneath that for you today?", "Is there a moment in it that stood out, one way or the other?", "What made you bring that up right now, of all times?"]
},

TOPICQ: {
 work: ["What part is the true heaviest — the workload, a specific person, or the fear underneath it?", "If one thing about work could change tomorrow, what would you choose?"],
 school: ["Which piece feels biggest: the material, the deadline, or what you fear it says about you?", "What's the smallest sliver you could face for just fifteen minutes?"],
 family: ["What do you wish they understood about you that they genuinely don't?", "Are you trying to be heard by them, or trying to protect yourself from them?"],
 partner: ["What's the one piece of it you keep replaying?", "Do you miss them, miss who you were around them, or fear being alone? All three are valid."],
 friends: ["Did something specific happen, or has it been slowly drifting?", "What would one good friendship actually look like on an ordinary Tuesday?"],
 health: ["How long has this been going on now?", "What has the body been saying that the mind keeps refusing to accept?"],
 money: ["What's the scariest concrete number in all this? Naming it often shrinks it.", "What's the next 48 hours that genuinely sits in your control?"],
 sleep: ["What does your last hour before bed actually consist of?", "Which is louder at night — the thoughts, or the physical wiredness?"],
 future: ["If nothing had to be guaranteed, what would tomorrow be for?", "What's one tiny thing that would feel like a step toward the you you'd like to be?"],
 selfimage: ["Whose voice does that judgment sound like, if you really listen closely?", "What's one thing your body did for you today — carried you, breathed, healed a cut?"],
 food: ["When did you last eat an actual meal, not just grazing?", "What's one thing you like that takes almost zero effort to get or make?"],
 hobbies: ["When did you last do it, and what exactly pulled you away?", "What did you love about it at the very start?"]
},

TOPICNOTE: {
 work: `And this is work-shaped pressure — which matters, because work stress quietly steals the rest you already aren't getting.`,
 school: `Academic pressure has one nasty trick: it disguises itself as a verdict on your intelligence. It's a measurement of one morning, not of you.`,
 family: `Family is where our deepest joys and our oldest wounds share an address. You can love them and be hurt by them at the same time — both are allowed.`,
 partner: `Heartbreak registers in the brain as genuine physical pain. You're not being dramatic — you're healing an actual wound.`,
 friends: `Friendship hunger is ordinary human hunger. People who insist they need no one are usually just the hungriest.`,
 health: `If this is body-stuff as well as mood-stuff, please loop in a real doctor too — some of what feels like depression lives partly in the body, and that's checkable.`,
 money: `Money stress echoes into everything else, which is why it looms so large. Tonight's goal isn't solving it — it's separating the real number from the imagined catastrophe.`,
 sleep: `Sleep debt makes every single feeling heavier. Fixing it won't fix your life, but it returns tools you currently can't reach.`,
 future: `Depression borrows your future and shows it to you in its own colours. Worth remembering the forecast is coming from a biased source.`,
 selfimage: `The mirror lies when your mood is low — not about your face, about absolutely everything else it reflects.`,
 food: `Eating poorly and feeling poorly feed each other in a loop. We can nudge that loop in the gentle direction, one small thing at a time.`,
 hobbies: `That matters — the map of what once lit you up is real data we can use, not nostalgia to feel bad about.`
},

SHOULD: [
 `I won't decide "{x}" for you — but here's the test I actually trust: what would you tell a dear friend standing exactly where you are? And which option lets you still like yourself tomorrow, either way?`,
 `On "{x}": decisions made in a low season are like texts sent at midnight — technically yours, but not your clearest you. If it still feels true after one decent night's sleep, it's probably true. What's pulling you each direction?`
],
REASSURE: [
 `You asked whether that's normal. Let me be plain: what you've described is a deeply human response to real pressure. You're not broken for feeling it, and you're not the only one who has.`,
 `Judging yourself for feeling this is like being soaked in rain and then blamed for being wet. The feeling gets a pass today — what's actually worth examining is what's causing it. Which do you want to take with you?`
],
WHYFEEL: [
 `Feelings arrive for layered reasons — usually some chemistry, some history, and some unmet need wearing today's disguise. Which strand do you want to trace: what happened, or what's been building underneath for longer?`,
 `Often it isn't one event — it's an accumulation finally meeting a limit. What's been stacking up quietly for you, well before today?`
],
WHYMEAN: [
 `The question every thoughtful heart has paced the floor at 2am. What I've come to believe: meaning isn't found like a lost coin — it's built, brick by brick, out of connection, care, and small acts that matter to someone. You asking the question is itself one brick laid.`,
 `Honestly? Purpose tends to find people who lean toward whatever stirs them, however quietly. So the practical version of your question: what's one thing — tiny — that made life feel worth it this week?`
],
UNKNOWN: [
 `"{w}" — that's the piece I'd like to understand properly. What does it actually mean for you, right now, in practice?`,
 `I want to get this right rather than fast{nm}. Walk me toward it from whichever end feels easiest to talk about.`,
 `Okay — so there's that sitting in the room with us. What feeling lives underneath those words?`
],
SHORTNUDGE: [
 `I'm here{nm} 💜 Whenever you're ready — a feeling, one word, a mess of sentences. Anything at all is a beginning.`,
 `Only a few letters, and that's fine. Tell me in pieces if pieces is what you've got.`
],
CLOSERS: [
 `And no pressure to answer beautifully. Messy is completely welcome here.`,
 `Take your time with that — I'm not going anywhere.`,
 `Whatever you answer, I'm on your side of it.`,
 `However it comes out in words, I'll do the work of understanding it.`
],
YESNO: {
 breathe:  {act:"breathe", text:`There we go 🌬️ the circle's open — in as it grows, out longer than in. I'm breathing right alongside you.`},
 journal:  {act:"journal", text:`Page's open ✍️ no rules and no grammar police. If the blank bites, start with "today I'm carrying…"`},
 music:    {act:"music", text:`Library's opening 🎶 start with the rain layer if choosing feels like too much — it's my favourite kind of lie, in a good way.`},
 walk:     {act:"wellness", text:`Good. The Wellness tab has a 10-minute sunshine walk waiting. Always the version that sounds least like a chore — that's the right prescription.`},
 reminder: {act:"remind", text:`Done ⏰ wind-down nudge set for 21:45. The pillow shouldn't be holding your thoughts — let the journal take them tonight instead.`},
 talk:     {act:null, text:`Then let's keep going — I'm listening properly this time. Start wherever it hurts most, or wherever it's least heavy. Your call.`},
 cbt:      {act:"tx:cbt", text:""},
 ground:   {act:"tx:ground", text:""},
 actdef:   {act:"tx:act", text:""},
 scale:    {act:"tx:scale", text:""},
 activate: {act:"tx:activate", text:""}
},
NOACK: [
 `Fair enough. Nothing in this room needs a yes. What IS actually true for you right now?`,
 `Okay — no agenda then. We can just sit with it quietly. And if anything else from today wants air, I'm here.`
],
YESVAGUE: [
 `Yes to which one exactly? I want to get this right rather than guess{nm} — say it in your own words.`,
 `I love the willingness, but tell me which thread you're saying yes to — we've got a couple open between us.`
],

WIS: [
 `Aaron Beck, the man who invented CBT, kept saying thoughts are not facts. Today we can test one of yours.`,
 `Marsha Linehan — who built DBT after her own near-drowning — taught that pain is inevitable but suffering is a choice about what you do in the first ten minutes after it lands.`,
 `Viktor Frankl survived more horror than any of us can hold, and still found the sentence: between what happens to you and your response, there is a space — and in that space is your freedom.`,
 `Carl Rogers left behind the gentlest paradox in psychology: strangely, the accepted person is the only one who ever changes.`,
 `Steven Hayes, the ACT researcher: you can't stop the waves, but you can learn to surf.`,
 `Bessel van der Kolk proved the body keeps the score — which is why the breathing and the walking in this app are real treatment, not decoration.`,
 `Don Miguel Ruiz's smallest agreement is the strongest: don't believe anything you hear from your own inner critic without evidence — including today's verdict.`,
 `Virginia Satir knew that the problem is rarely the problem; untreated feelings are. We can tend the feeling first.`
],

DIST: [
 {rx:/\balways\b|\bnever\b|\bevery ?time\b|\bforever\b|\bnobody ever\b/, name:"all-or-nothing thinking", note:"depression loves absolutes — reality almost never speaks in always and never."},
 {rx:/\beveryone\b|\bno ?one\b(?!\s?else)|\bnobody\b.*\bme\b|they all\b/, name:"mass mind-reading", note:"you've quoted an entire population. Who actually said it — or is that the illness freelancing?"},
 {rx:/\bdisaster|ruined\b|\bworst\b|\bdestroy(e|ing) me\b|\bend of me\b/, name:"catastrophising", note:"your mind skipped every middle chapter and opened on the ending."},
 {rx:/\bi'?m (?:a |an |such a |just a )?(?:failure|loser|burden|useless|worthless|stupid|nothing|nobody)\b/, name:"labelling", note:"that's a whole identity built from one data point. Behaviours aren't beings."},
 {rx:/\bshould\b|\bmust\b|\bhav[ae] to\b/, name:"should-rules", note:"whose rule is that — and does anyone you know carry it that strictly?"},
 {rx:/\bbecause of me\b|\bmy fault\b|\ball my\b/, name:"personalising", note:"events have many causes; the depressed mind insists on paying the whole bill."},
 {rx:/\bfeel(?:ing)? (?:like|that)\b.*\b(?:hopeless|pointless|no ?point|never get|won'?t change)\b/, name:"emotional reasoning", note:"feelings are weather reports, not prophecies — real, but not reliable about the future."}
],

TX: {
 cbt: { intro:"Then let's do this properly — the way Aaron Beck trained therapists to do it, thought by thought instead of vibes by vibes.",
  steps:["What's the exact thought, in its cruelest self-talked wording? Type it like it shows up at 3am.",
         "Good — it's on the table now instead of in your chest. Prosecutor's turn: what FACTS (not feelings) prove that thought true?",
         "Now the defence: what facts argue against it? Imagine a lawyer who's genuinely paid to defend you.",
         "Final move: write the truer sentence — same facts, minus the mind-reading and the forever-words. Say it back."],
  acks:["That's the thought, caught out loud. Caught thoughts lose half their voltage already.",
        "Evidence logged. Notice how specific we're being — depression deals in fog, CBT deals in facts.",
        "Good. You just did the hardest part yourself: treated a thought like a claim that needs proof.",
        "Watch what happens to the feeling while the sentence changes — that shift is the entire mechanism of CBT."],
  end:"Keep that truer sentence somewhere you'll actually see it. You didn't positive-think your way out — you evidence-ed your way out, and that one's stickier."},
 ground: { intro:"Let's pull you out of the spiral and into the room — this is Marsha Linehan's DBT distress kit, five senses, no philosophy.",
  steps:["Five: name five things you can literally see right now — even the boring ones. Say them.",
         "Four: four things you can physically feel — the chair, your clothes, air on your hands.",
         "Three: three sounds, near or far, annoying or lovely.",
         "Two: two smells — or two tastes if smells are a no today.",
         "One: one thing in this room you're quietly glad exists."],
  acks:["There — five real objects. The alarm says fire; your eyes just confirmed no fire.",
        "Your body's just been reminded where it is. Anxiety lives in the future; touch lives in now.",
        "Sounds noticed, and the nervous system clocked it. Keep going with me.",
        "Almost landed.",
        "That last one matters — one small good thing noticed on purpose is a dose of present tense."],
  end:"Check the worry now against one minute ago. Grounding never argues with anxiety — it just shows the body where it actually is. Same room, quieter alarm."},
 act: { intro:"Let's try what Steven Hayes calls defusion — not fighting the thought, stepping out of it onto the riverbank.",
  steps:["Say the heaviest thought you're carrying, plain and blunt: \"I am ___\".",
         "Now reword it once: \"I notice I'm having the thought that ___.\" What changes, even slightly?",
         "One more layer: \"And I'm willing to carry that thought while I ___.\" Fill it with anything today — tea, a walk, one email."],
  acks:["Say it again in your head — notice you can hear it without being it. That gap is the whole technique.",
        "That slight shift you felt? That's you being the sky instead of the weather.",
        "That's willingness — ACT's quiet superpower: not liking the discomfort, but making room for it while living anyway."],
  end:"You just did in three minutes what takes weeks in therapy — made a thought smaller without deleting it. You are the one noticing, never the thing noticed."},
 scale: { intro:"Let's make the invisible visible for a second — this scale question comes straight out of motivational interviewing.",
  steps:["Zero is the worst it could possibly be, ten is genuinely okay again. What number is tonight?",
         "Now my favourite follow-up: what's keeping it off the floor? What's stopping it being lower than it is?"],
  acks:["Numbers are honest when adjectives fail. Let's use it.",
        "That answer is evidence — depression reports only the number, never the reasons holding it up."],
  end:"Whatever the number: you just measured a moving thing, and moving things can be steered. Tomorrow night, ask again — direction matters more than altitude."},
 activate: { intro:"Depression shrinks your world by making everything optional until nothing is. Behavioral activation is how therapists reverse it — action first, motivation later. Deliberately tiny.",
  steps:["Pick ONE thing before tomorrow evening that takes under ten minutes: sunlight, one dish, one text, one stretch. It should feel almost embarrassingly small. What is it?",
         "When exactly will you do it, and what happens right before it? (The trigger does the remembering so you don't have to.)",
         "Last piece: after you do it — even badly — note one word about how you feel. That's the data that argues with the mood."],
  acks:["Small enough to survive a bad day — that's the entire art of it.",
        "Locked to a moment, so it has a real chance of actually happening.",
        "And the one-word note matters: depression predicts nothing will feel good, and the note is how you audit the prophecy."],
  end:"Behavioral activation runs on boring repetition, not inspiration. Do the tiny thing badly on purpose — half-done is evidence, and evidence compounds."}
}
};

function sgMem(){ if(!state.sageMem) state.sageMem = {cat:null, topic:null, pending:null, asked:[], hist:[], turns:0, lastQuote:"", lastOpener:"", lastCore:"", tx:null, scaleNum:null}; return state.sageMem; }
function sgNorm(raw){ return raw.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, " ").trim(); }
function sgFill(t, v){
  return String(t).replace(/\{nm\}/g, v.nm||"").replace(/\{q\}/g, v.q||"").replace(/\{x\}/g, v.x||"").replace(/\{w\}/g, v.w||"");
}
function sgPick2(pool, not){ if(!pool || !pool.length) return ""; const fresh = pool.filter(x=>x && x!==not); return pick(fresh.length ? fresh : pool.filter(x=>x)); }
function sgEmotions(s){
  const hits = [];
  for(const e of SGX.LEX){
    for(const w of e.words){
      const at = s.indexOf(w); if(at < 0) continue;
      const before = s.slice(Math.max(0, at-14), at);
      const neg = /(^|\s)(not|no|never|isn't|aren't|wasn't|don't|dont|didn't|can't|cant|hardly|barely|less|without)\s+$/.test(before);
      const intens = /(^|\s)(so|really|very|completely|totally|utterly|constantly|always|endlessly|super|absolutely|damn|fucking)\s+$/.test(before);
      hits.push({cat:e.cat, w, neg, val: (neg?-1.6:1) * (intens?1.4:1)});
    }
  }
  return hits;
}
function sgTopic(s){ for(const [id, rx] of SGX.TOPICS){ if(rx.test(s)) return id; } return null; }
function sgQuoted(raw){
  const m = raw.match(/(?:i feel|i felt|i am|i'm|im|ive been|i've been|i have been|i keep (?:thinking|feeling|wanting)|the problem is|what gets me is|my worry is|i can'?t stop)\s+([^?!.]{3,90})/i);
  if(m) return m[1].trim().replace(/\s+/g," ");
  const sent = raw.split(/[.!?\n]/).map(x=>x.trim()).filter(x=>x.length>6).sort((a,b)=>b.length-a.length)[0];
  return sent ? sent.replace(/^\s*(and|but|because|so)\s+/i,"").slice(0,90) : "";
}
function sgQuestion(s){
  const hasQ = s.includes("?");
  const lead = /^(what|why|how|when|where|who|can|could|should|would|will|do|does|am|is|are|may|might|tell)\b/.test(s);
  if(!hasQ && !lead) return null;
  if(/^(who are you|what are you|your name|are you (a )?(bot|ai|human|real)|are you (really )?(listening|there))|tell me about your ?self|who are you/.test(s)) return "identity";
  if(/\bwhat (is|are)\b|\bdefine\b|\bmeaning of\b|\bwhat do you mean/.test(s)) return "define";
  if(/\bwhat time\b|\bwhat'?s the time\b|\bwhat day\b|\bwhat'?s (today|the date)\b/.test(s)) return "datetime";
  if(/^(how are you|are you (ok|okay|alright|doing))\b/.test(s)) return "askSage";
  if(/\bwhat can you do\b|\byour features\b|\bwhat do you do\b/.test(s)) return "caps";
  if(/\b(what should i|should i)\b/.test(s)) return "should";
  if(/^(can you|could you|will you)\b/.test(s)) return "request";
  if(/^(can i|am i|is it (ok|okay|normal|weird|fine|safe))\b/.test(s)) return "reassurance";
  if(/^why\b|\bwhy do i\b|\bwhy am i\b|\bwhy does everything\b/.test(s)) return "why";
  if(/^how\b|\bhow do i\b|\bhow can i\b|\bhow to\b/.test(s)) return "how";
  return "open";
}
function sgMath(s){
  let m = s.replace(/(what('| i)?s|calculate|equals?|how much is|compute)/g, " ").replace(/[?=]/g, " ").trim();
  if(!m || !/[-+*/x]/.test(m) || !/\d/.test(m)) return null;
  m = m.replace(/x/gi, "*").replace(/\bplus\b/gi,"+").replace(/\bminus\b/gi,"-").replace(/\b(times|multiplied by|divided by)\b/gi, " ").trim();
  if(!/^[\d\s+\-*/().]+$/.test(m)) return null;
  try{ const val = Function('"use strict";return('+m+')')(); return (typeof val === "number" && isFinite(val)) ? Math.round(val*1e6)/1e6 : null; }
  catch(e){ return null; }
}
function sgSalient(s){
  const toks = s.replace(/[^a-z' ]/g, " ").split(" ").map(w=>w.replace(/^'+|'+$/g,"")).filter(w=>w.length>3 && !SGX.STOP.has(w));
  return toks.sort((a,b)=>b.length-a.length)[0] || "";
}
function sgAsk(mem, pool){
  if(!pool || !pool.length) return "";
  const fresh = pool.filter(x=>mem.asked.indexOf(x) < 0);
  const bank = fresh.length ? fresh : (mem.asked.length = 0, pool);
  const q = pick(bank); mem.asked.push(q); if(mem.asked.length > 40) mem.asked.shift();
  return q;
}

function sgLive(raw, s, nm){
  const mem = sgMem();
  mem.turns++;
  const v = {nm, q:"", w:"", x:""};
  const POS = {hopeful:1, loved:1};

  const math = sgMath(s);
  if(math !== null) return `It's ${math}. And if the arithmetic was actually a metaphor for something that isn't adding up in your life — I can absolutely sit with that too.`;

  const ackYes = /^(yes|yeah|yep|yup|sure|ok|okay|please|do it|lets go|let's go|go ahead|yeah sure|y)\b/.test(s) && s.length < 30;
  const ackNo  = /^(no|nope|nah|not really|no thanks|dont|don't bother|not now)\b/.test(s) && s.length < 30;
  if(ackYes && mem.pending){
    const a = SGX.YESNO[mem.pending];
    if(a){ mem.pending = null;
      if(a.act === "breathe") setTimeout(()=>startBreathing(), 700);
      if(a.act === "journal") setTimeout(()=>goto("journal"), 900);
      if(a.act === "music") setTimeout(()=>goto("music"), 900);
      if(a.act === "wellness") setTimeout(()=>goto("wellness"), 900);
      if(a.act === "remind"){ state.reminders.push({id:"s"+Date.now(), time:"21:45", icon:"🐨", label:"Wind down · screens off", enabled:true, firedOn:""}); save(); renderMore(); renderMiniReminders(); }
      if(a.act && a.act.indexOf("tx:") === 0){
        const k = a.act.slice(3);
        mem.tx = {kind:k, step:0};
        return SGX.TX[k].intro + " " + SGX.TX[k].steps[0];
      }
      return a.text;
    }
  }
  if(ackYes) { mem.pending = null; return sgFill(sgPick2(SGX.YESVAGUE, mem.lastOpener), v); }
  if(ackNo)  { mem.pending = null; mem.tx = null; return sgFill(sgPick2(SGX.NOACK, mem.lastOpener), v); }

  if(mem.tx && SGX.TX[mem.tx.kind]){ const txr = sgTxStep(raw, s, mem, nm); if(txr) return txr; }

  if(/^(hi|hii+|hello|hey|heya|yo|hola|salaam|salam|namaste|sup|morning|evening|good morning|good evening)\b/.test(s) && s.length < 22)
    return sgFill(mem.turns > 3 ? pick([`Back again{nm} — good. My branch's warm. What's the update since last time?`, `You came back. That itself takes something{nm}. What's present for you now?`]) : sgPick2([`Hello{nm} 🌸 I was hoping you'd drop by. What's the weather like inside today?`, `Hey{nm} 💜 I'm settled in on my branch. What's alive for you right now — good, heavy, or complicated?`, `There you are{nm}. Whatever today handed you, we can look at it together. How's the heart?`], mem.lastOpener), v);

  const qt = sgQuestion(s);
  if(/\b(weather|walk forecast|sky report)\b|is it (raining|rained|sunny|cold|hot|warm|going to be nice)\b|check the (sky|weather)|how warm|what'?s it like outside|nice outside/.test(s)){
    const city = (s.match(/(?:weather|sky|forecast)\s+(?:like\s+)?(?:in|for)\s+([a-z][a-z' .-]{1,28}?)(?=[?.!]|$)/i)||[])[1];
    if(/new sky|again|refresh/.test(s) && !city) netCfg().wx = null;
    return sgWeather(city ? city.trim().replace(/\s+/g, " ") : "");
  }
  if(/wisdom of (the|my) day|quote of (the|my) day|daily quote|give me (some )?wisdom|some wisdom|i need wisdom|wise words/.test(s)) return sgWisdom();
  if(/\bsos\b|\bemergency\b|help button/i.test(s)){ openSOS(); return `${nm?state.name+", ":""}the help screen is open 🆘 — big buttons: call emergency services, find a helpline in your country, or stay here and talk to me. Whatever you need in this minute, pick one. I'm not going anywhere.`; }
  if(qt === "datetime"){ const d = new Date(); return `It's ${d.toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})} on ${d.toLocaleDateString([], {weekday:"long", day:"numeric", month:"long"})}. And whatever hour it is, you spending a minute of it here is time spent well.`; }
  if(qt === "identity") return sgFill(pick([`I'm Sage — your koala companion in this app. Not a human, and I won't pretend to be one. What I genuinely offer: unlimited patience, zero judgement, and total privacy, because everything stays on this device. I can't replace a therapist or a friend's hug — but I can sit with you at 3am, guide your breathing, plan a gentler day, or find the right song. So: how are you, really?`, `A wise-ish koala with absolutely nowhere else to be 🐨 I'm built for listening, breathing with you, finding music, and telling you the honest truth. And if typing ever feels like too much, tap 🎙️ and just talk.`]), v);
  if(qt === "askSage") return sgFill(`Steady, and grateful to be asked — it's genuinely nice when someone checks in on the check-in person. ${mem.lastQuote ? `More importantly: last time you said "${mem.lastQuote.slice(0,60)}". I'm still holding that thread. How's it sitting now?` : `But your turn is the only clock I actually care about. How are you today?`}`, v);
  if(qt === "caps") return sgFill(`Here's my honest capability list: I can sit with you while you talk and help you find what you're actually feeling. I can guide your breathing, and I hold real therapeutic tools adapted from the major schools — CBT thought-checks, DBT-style 5-4-3-2-1 grounding, ACT defusion, behavioural activation and motivational-interviewing scales — I'll walk you through any of them step by step. I can point you to music from all over the world, open your journal for a brain-dump, set reminders (sleep, meals, walks), sketch gentle exercise plans, and speak everything aloud if reading is hard. And I'll always tell you when something needs a human professional rather than a koala. What I genuinely can't do: replace a therapist, or your own judgment about your life. Which tool is useful right now?`, v);
  if(qt === "define"){
    const keys = Object.keys(SGX.KNOW);
    for(const k of keys){ if(s.includes(k) || s.replace(/s\b/g,"").includes(k.replace(/s\b/g,""))) return SGX.KNOW[k]; }
    const word = (s.match(/what (?:is|are)\s+(?:a\s+|the\s+|an\s+)?([^?!.]{2,44})/i) || [])[1];
    if(word){ const w = word.trim(); return `I'll be straight with you: I hold proper knowledge about mood, anxiety, therapy, sleep, burnout and trauma — and "${w}" isn't something I should invent an answer for. But I'm genuinely curious about it. What brought "${w}" up, and what's your situation around it? I'll bring whatever I do know to that.`; }
    return `I'd rather be honest than pretend — what's the actual situation behind the question? I'll tell you exactly what I know and where I stop.`;
  }

  if(/(help me breathe|calm me down|ground me|panic button|start breathing|let'?s breathe|i need to calm)/.test(s)){
    setTimeout(()=>startBreathing(), 800);
    return sgFill(`Right here with you 🌬️ the circle's opening — in through the nose as it grows for 4, soft hold, and out longer than in. Longer exhales are the actual remote control for your nervous system; that's biology, not magic. One whole minute together.`, v);
  }
  if(/(what should i eat|what to eat|meal idea|something to eat|no appetite|haven'?t eaten|forgot to eat)/.test(s)){
    mem.pending = "journal";
    return sgFill(`${pick(SGX.TOPICQ.food)} ${pick([`For today, something warm, colourful and easy beats anything perfect: eggs + toast + a banana; rice + lentils + whatever vegetable is cheap; or yoghurt, honey and nuts when chewing feels like actual work. If appetite is gone — small, frequent and gentle still counts as nourishment. Water first, though. Deal? 💧`, `Comfort your body: soup, oats, or whatever asks the least of you right now. If eating has been hard lately, that's genuinely common with low moods — one real thing eaten today is the win, and I'll count it with you.`])}`, v);
  }
  if(/(suggest some (calm |soothing |relaxing )?music|what should i listen|calm music|play something|songs? for|music for)/.test(s)){
    setTimeout(()=>goto("music"), 900); mem.pending = "music";
    return sgFill(`Opening the library for you 🎶 given what you've described, I'd send you toward Ludovico Einaudi's "Nuvole Bianche" if words feel like too much, Hania Rani for quiet grey mornings, Ólafur Arnalds when you need to feel held by sound, or Asa if you want a voice like warm honey. Every corner of the world is in there — tell me what you actually pick and I'll tell you its story.`, v);
  }
  if(/(help me journal|what do i write|journal prompt|open my journal|start writing|i want to write)/.test(s)){
    setTimeout(()=>goto("journal"), 900); mem.pending = "journal";
    return sgFill(`The page is open ✍️ no rules, no grammar, no witness. If the blank page bites, steal one of these starts: "Today I'm carrying…", "Nobody knows, but…", or "If this feeling had a voice, it would say…". Write the ugly version — that's the one that actually helps.`);
  }
  if(/(what workout|help me exercise|some movement|should i work out|exercise idea|should i go for a walk)/.test(s)){
    setTimeout(()=>goto("wellness"), 900); mem.pending = "walk";
    return sgFill(`Movement is the most under-prescribed antidepressant we have — and I mean the gentle kind. A ten-minute walk already lifts brain chemistry for hours. In the Wellness library: sunshine walks, bedtime yoga, even a five-minute joy dance. Pick whatever sounds least like a chore; that's clinically the correct answer.`);
  }
  if(qt === "request") return sgFill(`Let me answer that honestly rather than just saying yes — ${pick([`sitting with you through exactly this is what I'm built for. Keep going; I'm listening properly.`, `the concrete tools I hold are: guided breathing, your journal, world music, gentle exercise plans, and reminders. Name which one you need and I'll open it right now.`, `some of it I can genuinely do, and some of it needs a human — and I'll always tell you which is which. Say more about what you're hoping for.`])}`, v);

  if(qt === "should"){
    const x = (s.match(/should i\s+([^?!.]{2,80})/i) || [])[1];
    v.x = x ? x.trim().replace(/^(\w)/, m=>m.toUpperCase()) : "this";
    return sgFill(sgPick2(SGX.SHOULD, mem.lastCore), v);
  }
  if(qt === "reassurance") return sgFill(sgPick2(SGX.REASSURE, mem.lastCore), v) + " " + pick(SGX.CLOSERS);
  if(qt === "why" && /meaning|purpose|point of (it|everything|life)|why am i here|why (do|am) i (even )?(alive|here|existing|exist)/.test(s)) return sgFill(sgPick2(SGX.WHYMEAN, mem.lastCore), v);
  if(qt === "why") return sgFill(sgPick2(SGX.WHYFEEL, mem.lastCore), v) + " " + pick(SGX.CLOSERS);

  const quote = sgQuoted(raw); v.q = quote.slice(0, 90);
  const hits = sgEmotions(s);
  const negated = {}; const cand = {}; const seen = {};
  for(const h of hits){
    const key = h.cat + h.w; if(seen[key]) continue; seen[key] = 1;
    if(h.neg){ negated[h.cat] = h.w; } else cand[h.cat] = Math.max(cand[h.cat] || 0, h.val);
  }
  let top = null, topV = 0;
  for(const k in cand){ if(!POS[k] && cand[k] > topV){ top = k; topV = cand[k]; } }
  let positive = null, posV = 0;
  for(const k in cand){ if(POS[k] && cand[k] > posV){ positive = k; posV = cand[k]; } }
  const negList = Object.keys(negated);
  const topic = sgTopic(s);
  mem.pending = null;

  if(!top && positive) { top = positive; }
  const negOnly = negList.length && !Object.keys(cand).length;
  if(negOnly && v.q) v.q = "not " + negated[negList[0]];

  if(negList.length && !top && !topic && !positive){
    const w = negated[negList[0]];
    return sgFill(`Okay — not "${w}". I'll follow your words rather than my assumptions${nm}. So what IS actually here instead: something else heavy, something lighter, or just unclear?`, v);
  }

  const negOverlap = negList.filter(c=>c===top);
  if(negOverlap.length && top && quote && !POS[top]) top = null;

  const negVals = Object.keys(cand).filter(k=>!POS[k] && cand[k] > 0.9);
  const mixed = negVals.length >= 2 ? negVals.slice(0,2) : null;

  const prevCat = mem.hist.length > 1 ? mem.hist[mem.hist.length-2] : null;
  const lift = prevCat && !POS[prevCat] && POS[top];
  const repeat = top && !POS[top] && mem.hist.filter(c=>c===top).length >= 2;

  const parts = [];
  if(v.q && (top || !positive)){
    const op = sgPick2(SGX.OPENERS[top] || [SGX.UNKNOWN[0]], mem.lastOpener);
    parts.push(sgFill(top ? op : SGX.UNKNOWN[0], {nm, q: v.q, w: sgSalient(s) || v.q.slice(0,20)}));
  } else if(v.q && positive){
    parts.push(sgFill(sgPick2(SGX.OPENERS[positive], mem.lastOpener), {nm, q: v.q, w: sgSalient(s) || v.q.slice(0,20)}));
  } else {
    const w = sgSalient(s) || (top || "");
    v.w = w;
    parts.push(sgFill(sgPick2(SGX.OPENERS[top] || SGX.UNKNOWN, mem.lastOpener), {nm, q: quote || w, w: w || "that"}));
  }

  if(mixed) parts.push(`And you named two things at once — ${mixed[0]} and ${mixed[1]}. That's not a contradiction, that's simply what being human sounds like when it's honest.`);
  else if(top) parts.push(sgPick2(SGX.CORE[top] || SGX.CORE.sad, mem.lastCore));
  if(topic && !POS[top]) parts.push(SGX.TOPICNOTE[topic]);
  const dist = sgDistortion(s);
  if(dist && top && !POS[top] && !mem.tx && Math.random() < .8) parts.push(`Careful — that phrasing is textbook ${dist.name}: ${dist.note}`);
  else if(top && !POS[top] && !mixed && !dist && Math.random() < .25) parts.push(pick(SGX.WIS));

  if(lift){
    const then = mem.lastQuote ? `"${mem.lastQuote.slice(0,52)}"` : "how it was a little while ago";
    parts.push(`And I want to mark this: when we started you were in ${prevCat} territory — ${then}. That shift came from something you did or let happen. What was it?`);
  } else if(repeat){
    parts.push(`You've circled this same ${top} feeling across a few messages now — which tells me it's genuinely sitting heavy rather than just passing through, so we don't have to skim it.`);
  }

  let pool = [];
  if(topic && !POS[top]) pool = pool.concat(SGX.TOPICQ[topic] || []);
  const catKey = mixed ? mixed[0] : top;
  pool = pool.concat(SGX.CATQ[catKey] || (catKey ? SGX.CATQ.sad : SGX.CATQ.open));
  if(!pool.length) pool = SGX.CATQ.open;
  const question = sgAsk(mem, pool);

  if(!mem.tx){
    const offerPool = {anxious:["breathe","ground","ground","talk"], sad:["talk","cbt","activate"], numb:["ground","activate","breathe"], angry:["journal","cbt"], confused:["actdef","scale","talk"], tired:["walk","activate"], lonely:["talk","activate"], sleepless:["reminder","ground"]}[top];
    if(offerPool && !POS[top] && !lift && !mem.pending && Math.random() < .65) mem.pending = pick(offerPool);
  }
  if(mem.pending) parts.push(`Quick offer — say "yes" and I'll ${{breathe:"open the breathing circle", journal:"open your journal", music:"put something soft on", walk:"point you at a ten-minute sunshine walk", reminder:"set the 21:45 wind-down nudge", talk:"just keep unravelling this with you", cbt:"walk you through a four-step CBT thought-check on the heaviest one", ground:"run 5-4-3-2-1 grounding with you, senses first", actdef:"try an ACT defusion move — making the thought smaller without deleting it", scale:"do a quick zero-to-ten gut check, motivational-interviewing style", activate:"pick one deliberately tiny action for before tomorrow evening"}[mem.pending]} — right here, no ceremony.`);

  if(top) { mem.hist.push(top); if(mem.hist.length > 10) mem.hist.shift(); mem.cat = top; }
  if(topic) mem.topic = topic;
  if(quote) mem.lastQuote = quote.slice(0,80);
  mem.lastOpener = parts[0] || mem.lastOpener;
  mem.lastCore = parts[1] || mem.lastCore;

  const sentences = parts.concat([question, pick(SGX.CLOSERS)])
    .map(p => String(p).trim().replace(/\s+/g, " "))
    .filter(p => p)
    .map(p => /[.?!…]$/.test(p) ? p : p + ".");
  return sentences.join(" ");
}

function sgDistortion(s){ for(const d of SGX.DIST){ if(d.rx.test(s)) return d; } return null; }
function sgTxStep(raw, s, mem, nm){
  const t0 = s.trim();
  if(/^(stop|quit|cancel|skip|enough|back off)\b/.test(t0) && t0.length < 24){
    mem.tx = null; mem.pending = null;
    return `Closed — nothing follows you out of this exercise, no homework guilt. ${pick(SGX.CLOSERS)}`;
  }
  const tx = SGX.TX[mem.tx.kind]; if(!tx){ mem.tx = null; return null; }
  const i = mem.tx.step;
  const ans = String(raw).trim().replace(/\s+/g," ").slice(0,90);
  const ack = tx.acks ? (tx.acks[Math.min(i, tx.acks.length-1)] || "") : "";
  if(mem.tx.kind === "scale" && i === 0){
    const n = (s.match(/\b(10|[0-9])\b/)||[])[1];
    if(n === undefined) return `A number is hard when everything's fog — that's okay. Zero is worst it could be, ten is genuinely okay again. What's tonight?`;
    mem.tx.scaleNum = +n;
    mem.tx.step = 1;
    return `${ack} You named ${n} of ten. ${+n > 4 ? "That means real weight is already holding you above the floor." : "And even at that depth, it isn't zero — which means something is still working for you."} ${tx.steps[1]}`;
  }
  if(i + 1 >= tx.steps.length){
    mem.tx = null;
    return `${ack}${ans && ans.length < 70 ? " — hold that, it matters." : ""} ${tx.end} ${pick(SGX.CLOSERS)}`.replace(/\s+/g," ").trim();
  }
  mem.tx.step = i + 1;
  return `${ack} ${tx.steps[i+1]}`.replace(/\s+/g," ").trim();
}

/* ==================== 8c. LUMEN — independent on-device insight bot ==================== */
const LUMEN_CAT = {sad:"🌧️ low", anxious:"⚡ anxious", angry:"🔥 angry", lonely:"🌑 lonely", ashamed:"🥀 ashamed",
  tired:"😴 drained", numb:"🌫️ numb", confused:"🌀 unsure", sleepless:"🌙 sleepless", grief:"🕯️ grieving",
  hopeful:"🌤️ hopeful", loved:"💜 loved"};
function lum(){ if(!state.lumen) state.lumen = defaultState().lumen; return state.lumen; }
function lumFact(f){ const L=lum(); if(!L.facts.includes(f)){ L.facts.push(f); if(L.facts.length>40) L.facts.shift(); } }
function lumTrack(raw, s){
  const L = lum(); if(!L.on) return;
  L.events.chats++;
  const hits = sgEmotions(s); const cand = {};
  for(const h of hits){ if(!h.neg) cand[h.cat] = (cand[h.cat]||0) + h.val; }
  let top = null, tv = 0;
  for(const k in cand){ if(cand[k] > tv){ top = k; tv = cand[k]; } }
  if(top){ L.moods.push({d:dayKey(), cat:top}); if(L.moods.length>400) L.moods.shift(); }
  const topic = sgTopic(s);
  if(topic) L.topics[topic] = (L.topics[topic]||0)+1;
  for(const w of (s.match(/[a-z']{5,}/g)||[])){ if(!SGX.STOP.has(w)) L.words[w] = (L.words[w]||0)+1; }
  if(Object.keys(L.words).length > 300){
    L.words = Object.fromEntries(Object.entries(L.words).sort((a,b)=>b[1]-a[1]).slice(0,150));
  }
  const nmF = raw.match(/my name is ([A-Za-z'-]{2,20})/i);   if(nmF) lumFact("Name: "+nmF[1]);
  const age = raw.match(/i(?:'m| am)? ?(\d{1,2}) years? old/i); if(age) lumFact("Age: "+age[1]);
  const loc = raw.match(/i(?:'m| am) (?:from|living in|in) ([A-Za-z ]{3,25})/i); if(loc) lumFact("From: "+loc[1].trim());
  const wrk = raw.match(/i work (?:as|at) ([^.!?\n]{3,50})/i);  if(wrk) lumFact("Work: "+wrk[1].trim());
  const st  = raw.match(/i(?:'m| am) (?:a|an) (student|teacher|nurse|doctor|engineer|designer)/i); if(st) lumFact("Is a "+st[1]);
  save();
}
function lumInsights(){
  const L = lum(); const out = [];
  const recent = L.moods.slice(-30);
  if(recent.length >= 3){
    const tally = {}; recent.forEach(m=> tally[m.cat]=(tally[m.cat]||0)+1);
    const heavy = Object.entries(tally).sort((a,b)=>b[1]-a[1])[0];
    out.push(`Most of what you've shared lately reads as ${LUMEN_CAT[heavy[0]]||heavy[0]} (${heavy[1]} of your last ${recent.length} messages).`);
    const HALF = Math.floor(recent.length/2);
    const POSC = {hopeful:1, loved:1};
    const lift = recent.slice(HALF).filter(m=>POSC[m.cat]).length - recent.slice(0,HALF).filter(m=>POSC[m.cat]).length;
    if(lift > 0) out.push("There are more lighter moments in your recent messages than earlier ones — that direction matters.");
  }
  const tt = Object.entries(L.topics).sort((a,b)=>b[1]-a[1]);
  if(tt.length) out.push(`The space your thoughts keep returning to is "${tt[0][0]}" — ${tt[0][1]} mention${tt[0][1]>1?"s":""}.`);
  const days = {};
  L.moods.forEach(m=>{ days[m.d]=(days[m.d]||0)+1; });
  const activeDays = Object.keys(days).length;
  if(activeDays > 1) out.push(`You've opened up across ${activeDays} different days — that's a pattern of showing up for yourself.`);
  if(state.streak.count > 2) out.push(`Your self-care streak is at ${state.streak.count} days. Lumen notes streaks as evidence, not luck.`);
  if(!out.length) out.push("Lumen is still listening for patterns — it needs a few conversations or journal entries before it has anything honest to say.");
  return out;
}
function renderLumen(){
  const L = lum(); const box = $("#lumen-body"); if(!box) return;
  const pill = $("#lumen-state"); if(pill){ pill.textContent = L.on ? "watching · on-device" : "paused"; pill.classList.toggle("off", !L.on); }
  const tog = $("#btn-lumen-toggle"); if(tog) tog.textContent = L.on ? "Pause Lumen" : "Wake Lumen";
  if(!L.on){ box.innerHTML = `<p class="muted small">Lumen is paused — nothing new is being recorded. Everything it already knows is still here, and still yours.</p>`; return; }
  const days = Math.max(1, Math.round((Date.now()-L.since)/864e5));
  const words = Object.entries(L.words).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([w,n])=>`<span class="lum-word">${w} <i>×${n}</i></span>`).join("");
  const topics = Object.entries(L.topics).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([t,n])=>`<span class="lum-topic">${t} <i>${n}</i></span>`).join("");
  const last7 = [];
  for(let i=6;i>=0;i--){ const d = new Date(Date.now()-i*864e5).toISOString().slice(0,10);
    const ms = L.moods.filter(m=>m.d===d); const cat = ms.length ? ms[ms.length-1].cat : null;
    last7.push(`<div class="lum-bar" title="${d}${cat?": "+cat:""}"><span class="lum-bar-fill ${cat||""}">${cat? (LUMEN_CAT[cat]||"")[0] : "·"}</span></div>`); }
  box.innerHTML = `
    <p class="lum-line">Tracking for <b>${days} day${days>1?"s":""}</b> · <b>${L.events.chats}</b> conversations · <b>${L.events.entries}</b> journal entries · <b>${L.events.breaths}</b> breathing sessions</p>
    <div class="lum-week">${last7.join("")}</div>
    ${topics? `<p class="lum-line"><b>Recurring topics:</b> ${topics}</p>`:""}
    ${words? `<p class="lum-line"><b>Your frequent words:</b> ${words}</p>`:""}
    ${L.facts.length? `<p class="lum-line"><b>Personal facts you've shared:</b> ${L.facts.map(f=>`<span class="lum-topic">${f}</span>`).join("")}</p>`:""}
    <div class="lum-insights">${lumInsights().map(i=>`<p>🧭 ${i}</p>`).join("")}</div>`;
}
function lumenShowAll(){
  const L = lum();
  const rows = [
    ["Identity facts", L.facts.length? L.facts.join(" · ") : "—"],
    ["Name on file", state.name || "—"],
    ["Language", state.lang],
    ["Since", new Date(L.since).toLocaleString()],
    ["Event counts", JSON.stringify(L.events)],
    ["Topic ledger", Object.entries(L.topics).map(([k,v])=>`${k}: ${v}`).join(" · ") || "—"],
    ["Frequent words", Object.entries(L.words).sort((a,b)=>b[1]-a[1]).slice(0,30).map(([k,v])=>`${k}(${v})`).join(", ") || "—"],
    ["Mood timeline (last 40)", L.moods.slice(-40).map(m=>`${m.d}:${m.cat}`).join(" · ") || "—"]
  ];
  openModal("🧭 Everything Lumen knows", `<p class="muted small">This is the complete file — nothing else exists, and none of it leaves this device.</p>
    <div class="lum-dump">${rows.map(([k,v])=>`<p><b>${k}</b><br>${v}</p>`).join("")}</div>`);
}
function lumenClear(){
  if(!confirm("Erase Lumen's entire profile? Sage's memory of your chats stays intact.")) return;
  state.lumen = defaultState().lumen; save(); renderLumen(); toast("Lumen starts fresh 🌱","🧭");
}
function lumenToggle(){
  const L = lum(); L.on = !L.on; save(); renderLumen();
  toast(L.on? "Lumen is watching again — on-device only 🧭" : "Lumen paused. Nothing new is recorded.", "🧭");
}

/* ==================== 8e. VOICE FOR ALL — accessibility engine ==================== */
function a11y(){ if(!state.a11y) state.a11y = defaultState().a11y; return state.a11y; }
let sayQ = [], sayBusy = false;
function sayLoud(text){
  if(!("speechSynthesis" in window) || text == null) return;
  const clean = String(text).replace(/[\p{Extended_Pictographic}]/gu,"").replace(/\s+/g," ").trim().slice(0,520);
  if(!clean) return;
  sayQ.push(clean); if(sayQ.length > 6) sayQ = sayQ.slice(-6);
  if(!sayBusy) sayPump();
}
function sayPump(){
  const t = sayQ.shift();
  if(!t){ sayBusy = false; return; }
  sayBusy = true;
  const A = a11y();
  const u = new SpeechSynthesisUtterance(t);
  u.rate = A.rate || .95; u.pitch = 1.05;
  if(voiceChosen) u.voice = voiceChosen;
  u.lang = voiceChosen ? voiceChosen.lang : (SR_LANG[lang] || "en-US");
  u.onend = u.onerror = ()=>{ sayBusy = false; if(sayQ.length) sayPump(); };
  speechSynthesis.speak(u);
}
function hush(){ sayQ.length = 0; sayBusy = false; try{ speechSynthesis.cancel(); }catch(e){} }
const VIEW_DESC = {
  home:"Home. Mood check-in, your day, and widgets.",
  assistant:"Talk with Sage. The conversation, the typing field, the voice button and send.",
  wellness:"Wellness. Breathing circle and exercise plans.",
  music:"Music. Calm sounds, the theme picker, and the artist library.",
  journal:"Journal. Space to write or dictate, and your saved entries.",
  more:"Care and community. Voice settings, reminders, Lumen, reviews, security and languages."
};
function a11yAnnounce(view){ const label = "Opened " + (VIEW_DESC[view] || view); srAnnounce(label); const A = a11y(); if(A.sr || A.cmd) sayLoud(label); }
let a11yTapBound = false;
function a11yTapBind(){
  if(a11yTapBound) return; a11yTapBound = true;
  document.addEventListener("pointerup", e=>{
    if(!a11y().sr || !e.target || !e.target.closest) return;
    const el = e.target.closest("button, a, .msg, .tab, .qp, .jentry, .widget, .artist-card, h2, h3, input, textarea, select");
    if(!el) return;
    let label;
    if(el.tagName === "INPUT") label = el.type === "password" ? "Password field" : (el.getAttribute("aria-label") || el.placeholder || el.type || "input");
    else if(el.tagName === "TEXTAREA") label = el.placeholder || "text box";
    else label = (el.getAttribute && el.getAttribute("aria-label")) || el.textContent;
    label = (label || "").trim().replace(/\s+/g," ").slice(0,90);
    if(label) sayLoud(label);
  }, true);
}
/* voice commands — hands-free navigation */
let vcRecog = null;
function vcStart(){
  if(!SRc || vcRecog) return;
  vcRecog = new SRc();
  vcRecog.lang = SR_LANG[lang] || "en-US";
  vcRecog.continuous = true; vcRecog.interimResults = false; vcRecog.maxAlternatives = 1;
  vcRecog.onresult = e => { for(const res of e.results){ if(res.isFinal) vcHandle(res[0].transcript); } };
  vcRecog.onerror = ev => {
    if(ev.error === "not-allowed" || ev.error === "service-not-allowed"){
      a11y().cmd = false; save(); renderA11y();
      toast("Microphone permission is needed for voice commands 🎙️");
    }
  };
  vcRecog.onend = ()=>{ vcRecog = null; if(a11y().cmd) setTimeout(()=>{ if(a11y().cmd) vcStart(); }, 600); };
  try{ vcRecog.start(); }catch(e){}
}
function vcStop(){ if(vcRecog){ const r = vcRecog; vcRecog = null; try{ r.onend = null; r.abort(); }catch(e){} } }
function vcHandle(t){
  t = sgNorm(t || ""); if(!t) return;
  if(/\b(stop|quiet|silence|shhh)\b/.test(t)){ hush(); return; }
  if(/\b(help|commands|command list|what can i say)\b/.test(t)){
    sayLoud("Voice commands: go home, talk to Sage, music, journal, wellness, more. Actions: log water, mood happy, sad, or tired, next theme, read reminders, add reminder, read screen, read last, what's the weather, give me wisdom, and stop.");
    return;
  }
  /* ---- app actions beyond navigation ---- */
  if(/log (a )?water|water (please|logged)|add water|drank water/.test(t)){
    if(!state.water || state.water.d !== dayKey()) state.water = {d:dayKey(), n:0};
    state.water.n = Math.min(8, state.water.n + 1); save(); renderWidgets();
    sayLoud("Glass " + state.water.n + " of 8 logged. Keep going — your body will thank you.");
    return;
  }
  if(/\bnext theme\b|\bswitch theme\b|\banother theme\b/.test(t)){
    const list = THEMES.map(x=>x.id); const ni = (list.indexOf(state.theme||"grove")+1) % list.length;
    switchTheme(list[ni]); sayLoud("Switched the theme music to " + THEMES[ni].name + ".");
    return;
  }
  if(/(deep|calm|smooth) theme|theme (deep|calm|ocean|night|velvet)/.test(t)){
    const want = /night/.test(t)?"night":/velvet/.test(t)?"velvet":/ocean/.test(t)?"ocean":/deep/.test(t)?"deep":"grove";
    switchTheme(want); sayLoud("Theme set to " + themeById(want).name + "."); return;
  }
  if(/\bmood\b|\bi feel\b/.test(t) && /(happy|sad|ok|okay|good|fine|tired|anxious|calm|angry|grateful|low|great|meh|awful|stressed|so-so)/.test(t)){
    const map = {great:"great", happy:"great", good:"great", okay:"okay", ok:"okay", fine:"okay", calm:"okay", grateful:"okay", stressed:"anxious", anxious:"anxious", meh:"meh", "so-so":"meh", tired:"meh", sad:"sad", low:"sad", awful:"sad", angry:"angry"};
    const key = Object.keys(map).find(k=>new RegExp("\\b"+k+"\\b").test(t));
    if(key){
      state.moods.push({d:dayKey(), m:map[key]}); save(); renderWidgets();
      if(typeof updateStreak === "function") updateStreak();
      sayLoud("Mood logged as " + map[key] + " for today. Thank you for checking in with yourself."); return;
    }
  }
  if(/add reminder|new reminder|remind me/.test(t)){ goto("more"); sayLoud("Opening the reminders section. There's a box to type the label and a time picker — or tell Sage what and when, like: remind me to stretch at six."); return; }
  if(/what time|the time/.test(t)){ const d=new Date(); return sayLoud("It's " + d.toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}) + "."); }
  if(/what day|the date|today'?s date/.test(t)){ const d=new Date(); return sayLoud("Today is " + d.toLocaleDateString([], {weekday:"long", day:"numeric", month:"long"}) + "."); }
  if(/\bweather\b|\bthe sky\b|walk forecast|is it raining|\btemperature\b/.test(t)){
    const city = (t.match(/weather (?:like )?(?:in|for) ([a-z' .-]{2,28})/i)||[])[1];
    return netReply(sgWeather(city ? city.trim() : ""));
  }
  if(/\bwisdom\b|\bquote\b/.test(t)) return netReply(sgWisdom());
  if(/(bigger|larger|increase|go big|more)/.test(t) && /\b(text|font|words|letters)\b/.test(t) && !/water/.test(t)) return bumpVisionZoom(20);
  if(/(smaller|decrease|too big|reduce|shrink)/.test(t) && /\b(text|font|words|letters|size)\b/.test(t)) return bumpVisionZoom(-20);
  if(/(reset|default|standard).{0,8}(text|font|view|zoom|size)/.test(t)){ vision().zoom = 100; applyVision(); save(); renderVision(); return sayLoud("Back to standard size."); }
  if(/dark mode|night mode/.test(t)) return setVisionMode("dark");
  if(/high contrast|contrast mode|maximum contrast/.test(t)) return setVisionMode("hc");
  if(/light mode|normal colors|standard mode/.test(t)) return setVisionMode("light");
  if(/\bsos\b|emergency button|panic button/.test(t)){ openSOS(); return; }
  if(/(simple|plain|easy) (language|words)/.test(t)){ const on = !vision().plain; vision().plain = on; save(); renderVision(); return sayLoud(on ? "Plain language on. Sage will use short words and short sentences." : "Plain language off."); }
  if(/focus mode|one thing at a time/.test(t)){ const on = !vision().focus; vision().focus = on; applyVision(); save(); renderVision(); return sayLoud(on ? "Focus mode on. One gentle step at a time." : "Focus mode off. The full app is back."); }
  if(/dyslexia|easy reading font/.test(t)){ const on = !vision().dys; vision().dys = on; applyVision(); save(); renderVision(); return sayLoud(on ? "Dyslexia friendly font on." : "Dyslexia font back to normal."); }
  if(/color blind|colour blind|safe colors|safe colours/.test(t)){ const order = ["none","deut","prot","trit"]; const names = {none:"the app's normal colours", deut:"deuteranopia-safe colours", prot:"protanopia-safe colours", trit:"tritanopia-safe colours"}; const nx = order[(order.indexOf(vision().cb||"none")+1)%order.length]; vision().cb = nx; applyVision(); save(); renderVision(); return sayLoud("Now using " + names[nx] + "."); }
  if(/head control|move with my head/.test(t)){ const on = !vision().head; vision().head = on; if(on){ if(!headStart()){ return; } } else headStop(); save(); renderVision(); return; }
  if(/(find|where|show|near).{0,12}(calm|quiet|peaceful|park|green|nature)/.test(t) || /calm place|quiet place/.test(t)){ goto("wellness"); sayLoud("Searching for calm places near you now."); return findCalmPlaces(); }
  if(/(flash|light) alert|screen flash/.test(t)){ const on = vision().flash === false; vision().flash = on; save(); renderVision(); if(on) flashAlertFor("care"); return sayLoud(on ? "Flash alerts on. The screen edges glow for notifications." : "Flash alerts off."); }
  if(/test flash|flash test/.test(t)){ ["reminder","care","urgent","done"].forEach((k,i)=>setTimeout(()=>flashAlertFor(k), i*900)); return sayLoud("Showing the four flash colors."); }
  if(/read (what i|my) (typed|input)|read the (input|box)/.test(t)){ const inp = $("#chat-input"); return sayLoud(inp && inp.value.trim() ? "You typed: " + inp.value.trim() : "The message box is empty."); }
  if(/\bsend\b|\bpost (that|it|this)\b/.test(t)){ const inp = $("#chat-input"); if(inp && inp.value.trim()){ const m = inp.value; inp.value=""; goto("assistant"); userSend(m); sayLoud("Sending that to Sage now."); } else sayLoud("There's nothing in the message box to send."); return; }
  if(/read (the )?(screen|page)|what('?s| is) on screen/.test(t)) return vcReadScreen();
  if(/read last|repeat|say (that )?again/.test(t)){
    const last = [...state.chat].reverse().find(c=>c.who === "bot");
    return sayLoud(last ? last.text : "There's no message from Sage yet to repeat.");
  }
  if(/read reminders?|any reminders/.test(t)){
    const rs = state.reminders.filter(r=>r.enabled);
    return sayLoud(rs.length ? "You have " + rs.length + " reminders. " + rs.map(r=>r.label + " at " + r.time).join(". ") : "No reminders are set right now.");
  }
  if(/\b(go |open |back to |take me to )?(home|dashboard|start)\b/.test(t)) return goto("home");
  if(/\b(sage|chat|talk|assistant)\b/.test(t)) return goto("assistant");
  if(/\bmusic\b|\bsongs?\b/.test(t)) return goto("music");
  if(/\bjournal\b|\bwrite\b|\bwriting\b/.test(t)) return goto("journal");
  if(/\bwellness\b|\bexercise\b|\bbreath\w*\b|\bworkout\b/.test(t)) return goto("wellness");
  if(/\bmore\b|\bsettings\b|\breminders?\b|\blanguage\b|\bsecurity\b/.test(t)) return goto("more");
  if(/thank/.test(t)) return sayLoud("Anytime. That is what I am here for.");
}
function vcReadScreen(){
  const view = document.querySelector(".view.active"); if(!view) return;
  const title = ((view.querySelector(".view-title")||{}).textContent||"").trim();
  const heads = [...view.querySelectorAll("h3")].slice(0,8).map(h=>h.textContent.trim().replace(/\s+/g," ")).filter(Boolean);
  sayLoud(title + (heads.length ? ". Sections: " + heads.join(", ") + "." : ""));
  const paras = [...view.querySelectorAll("p")].slice(0,5).map(p=>p.textContent.trim().replace(/\s+/g," ")).filter(x=>x.length > 20);
  if(paras.length) sayLoud(paras.join(" "));
  const msgs = [...view.querySelectorAll(".msg")].slice(-3).map(m=>m.textContent.trim());
  if(msgs.length) sayLoud("Latest messages. " + msgs.join(" Then: "));
}
function renderA11y(){
  const A = a11y();
  const vr = $("#a11y-vr"), sr = $("#a11y-sr"), cmd = $("#a11y-cmd"), rate = $("#a11y-rate"), pill = $("#a11y-state");
  if(vr) vr.checked = A.vr !== false;
  if(sr) sr.checked = !!A.sr;
  if(cmd){
    cmd.checked = !!A.cmd;
    if(!SRc){ cmd.disabled = true; cmd.closest(".a11y-row").classList.add("dim"); cmd.closest(".a11y-row").title = "This browser doesn't support speech recognition"; }
  }
  if(rate) rate.value = Math.round((A.rate || .95)*100);
  if(pill) pill.textContent = [A.vr!==false?"speaks replies":"", A.sr?"tap-reads":"", A.cmd?"voice-nav":""].filter(Boolean).join(" · ") || "quiet";
  a11yTapBind();
}
function a11yBind(){
  const vr = $("#a11y-vr"); if(!vr || vr.dataset.bound) return; vr.dataset.bound = "1";
  const sr = $("#a11y-sr"), cmd = $("#a11y-cmd"), rate = $("#a11y-rate"), test = $("#btn-a11y-test");
  vr.onchange = ()=>{ a11y().vr = vr.checked; if(!vr.checked) hush(); save(); renderA11y(); if(vr.checked) sayLoud("Sage will speak replies out loud now."); };
  sr.onchange = ()=>{ a11y().sr = sr.checked; save(); renderA11y(); if(sr.checked) sayLoud("Tap reading on. Touch anything and I will name it as it works."); else hush(); };
  cmd.onchange = ()=>{
    a11y().cmd = cmd.checked; save();
    if(cmd.checked){ sayLoud("Voice navigation on. Say help any time for the command list."); vcStart(); }
    else { vcStop(); hush(); }
    renderA11y();
  };
  rate.oninput = ()=>{ a11y().rate = rate.value/100; save(); };
  test.onclick = ()=>{ hush(); sayLoud("This is Serenity speaking. If you can hear this clearly, then every reply, every button, and every page can be spoken to you. Say help at any time for voice commands."); };
}


/* ==================== 8f. ONLINE LAYER — hybrid online/offline ====================
   Privacy rule: this layer only ever FETCHES public data (a quote, the sky).
   Nothing about the user is ever sent out. Every feature degrades to cache or
   built-in fallback when offline. */
function netCfg(){ if(!state.net) state.net = {wis:null, wisDay:"", wx:null}; return state.net; }
function isOnline(){ return navigator.onLine !== false; }
const NET_WIS = [
  ["The wound is the place where the Light enters you.", "Rumi"],
  ["Almost everything will work again if you unplug it for a few minutes — including you.", "Anne Lamott"],
  ["You have been assigned this mountain to show others it can be moved.", "Yehuda Berg"],
  ["The way to get started is to quit talking and begin doing.", "Walt Disney"],
  ["Fall seven times, stand up eight.", "Japanese proverb"],
  ["What you seek is seeking you.", "Rumi"],
  ["No winter lasts forever; no spring skips its turn.", "Hal Borland"],
  ["Gratitude turns what we have into enough.", "Aesop"]
];
function fetchJSON(url, ms){
  const ctrl = new AbortController();
  const t = setTimeout(()=>ctrl.abort(), ms || 7000);
  return fetch(url, {signal:ctrl.signal}).then(r=>{ clearTimeout(t); if(!r.ok) throw new Error("HTTP "+r.status); return r.json(); },
    e=>{ clearTimeout(t); throw e; });
}
function netOwnWisdom(idx){
  const doy = Math.floor((Date.now() - new Date(new Date().getFullYear(),0,0)) / 864e5);
  return fetchJSON("./wisdom.json", 6000).then(arr=>{
    if(!arr || !arr.length) throw new Error("empty wisdom.json");
    const x = idx === undefined ? arr[doy % arr.length] : arr[Math.floor(Math.random()*arr.length)];
    return {q:String(x.q).trim(), a:String(x.a||"Unknown").trim(), own:true};
  }).catch(()=>null);
}
async function netFetchWisdom(force){
  const N = netCfg();
  if(!force && N.wis && N.wisDay === dayKey()) return N.wis;
  if(!isOnline()) return N.wis;
  let got = null;
  try{
    const a = await fetchJSON("https://zenquotes.io/api/today", 6000);
    if(a && a[0] && a[0].q) got = {q:String(a[0].q).trim(), a:String(a[0].a||"Unknown").trim(), live:true};
  }catch(e){}
  if(!got) got = await netOwnWisdom();
  if(got){ N.wis = got; N.wisDay = dayKey(); save(); }
  renderNet();
  return N.wis;
}
/* ---- weather (Open-Meteo: no key, no account, coordinates only) ---- */
function wxInfo(code){
  if(code === 0) return {e:"☀️", t:"clear sky"};
  if(code <= 2) return {e:"🌤️", t:"mostly clear"};
  if(code === 3) return {e:"⛅", t:"partly cloudy"};
  if(code <= 48) return {e:"🌫️", t:"fog"};
  if(code <= 57) return {e:"🌦️", t:"drizzle"};
  if(code <= 67) return {e:"🌧️", t:"rain"};
  if(code <= 77) return {e:"🌨️", t:"snow"};
  if(code <= 82) return {e:"🌧️", t:"showers"};
  if(code <= 86) return {e:"🌨️", t:"snow showers"};
  return {e:"⛈️", t:"thunderstorm"};
}
function wxHeadline(wx){
  const c = wx.cur, inf = wxInfo(c.weather_code||0);
  const rain = wx.rain === null || wx.rain === undefined ? "" : " · rain " + wx.rain + "%";
  return `${inf.e} ${Math.round(c.temperature_2m)}° (feels ${Math.round(c.apparent_temperature)}) · ${inf.t}${rain}`;
}
function wxAdvice(wx){
  const c = wx.cur, rain = +wx.rain || 0;
  if(rain >= 65) return "Rain's likely — if the walk moves indoors, dance-five counts as a walk today.";
  if(c.weather_code >= 51 && c.weather_code <= 67) return "Light rain — a slow walk with hood up is honestly quite good for the soul. Umbrella optional.";
  if(Math.round(c.temperature_2m) >= 30) return "Hot out — shade route, water in hand, morning or evening beats midday.";
  if(Math.round(c.temperature_2m) <= 5) return "Cold — layers, keep moving, ten minutes still counts.";
  return "Genuine walking sky. Ten minutes, no destination needed.";
}
function wxSageLine(wx){
  const c = wx.cur, inf = wxInfo(c.weather_code||0);
  return `The real sky where you are: ${Math.round(c.temperature_2m)} degrees, ${inf.t}${wx.rain ? ", rain " + wx.rain + "% today" : ""}. ${wxAdvice(wx)}`;
}
async function wxByCity(name){
  const g = await fetchJSON("https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(name) + "&count=1", 7000);
  const hit = g && g.results && g.results[0];
  if(!hit) throw new Error("city not found");
  return fetchWeather({lat:hit.latitude, lon:hit.longitude, label:hit.name});
}
function fetchWeather(coords){
  return new Promise((resolve, reject)=>{
    const go = (lat, lon, label)=>{
      fetchJSON(`https://api.open-meteo.com/v1/forecast?latitude=${(+lat).toFixed(3)}&longitude=${(+lon).toFixed(3)}&current=temperature_2m,apparent_temperature,weather_code&daily=precipitation_probability_max&timezone=auto`, 8000)
        .then(j=>{
          if(!j || !j.current) throw new Error("bad payload");
          const N = netCfg();
          N.wx = {lat:+lat, lon:+lon, label:label||"", at:Date.now(), cur:j.current,
                  rain: j.daily && j.daily.precipitation_probability_max ? j.daily.precipitation_probability_max[0] : null};
          save(); renderNet(); renderSky(); resolve(N.wx);
        }).catch(reject);
    };
    if(coords) return go(coords.lat, coords.lon, coords.label);
    if(!navigator.geolocation) return reject(new Error("no geolocation"));
    navigator.geolocation.getCurrentPosition(
      p=>go(p.coords.latitude, p.coords.longitude, ""),
      ()=>reject(new Error("location denied")),
      {timeout:8000, maximumAge:600000});
  });
}
function netFreshWisdom(){
  return fetchJSON("https://zenquotes.io/api/random", 6000).then(a=>{
    if(a && a[0] && a[0].q) return {q:String(a[0].q).trim(), a:String(a[0].a||"Unknown").trim(), live:true};
    return netOwnWisdom(true);
  }).catch(()=>netOwnWisdom(true));
}
/* ---- sage-facing replies (sync; async results arrive as extra bot messages) ---- */
function sgWisdom(){
  const N = netCfg();
  if(N.wis) return `Here's wisdom for right now: "${N.wis.q}" — ${N.wis.a}. ${pick(["Sit with it a moment — quotes only work when you let one land.", "Say it once out loud if you can. That's when it stops being words and starts being yours.", "I didn't pick that one at random — I fetched it, checked it was worth carrying, and brought it to you."])}`;
  if(!isOnline()){ const w = pick(NET_WIS); return `No signal out there, so from my own pocket: "${w[0]}" — ${w[1]}. Offline never means empty in here.`; }
  netFreshWisdom().then(x=>{
    if(x){ N.wis = x; N.wisDay = dayKey(); save(); renderNet(); botSay(`Here it is, fresh from the wind: "${x.q}" — ${x.a}. Now saved on-device — it'll be here even offline.`); }
    else { const w = pick(NET_WIS); botSay(`Every source is quiet right now — so take this one I keep by heart: "${w[0]}" — ${w[1]}.`); }
  });
  return `One moment — I'm reaching out to the wind for something worth sitting with. It'll land right here in a second.`;
}
function sgWeather(city){
  const N = netCfg();
  if(city){
    if(!isOnline()) return N.wx ? `No internet, so I can't check ${city} — but your last sky here: ${wxSageLine(N.wx)}` : `No internet, and ${city} is out of reach — the offline walk plan in Wellness still works fine.`;
    wxByCity(city).then(wx=>botSay(`Sky over ${city}: ${wxSageLine(wx)}`))
      .catch(()=>botSay(`I couldn't find that place or reach the weather service — check the spelling, or allow location for your own sky.`));
    return `Looking up the sky over ${city}… one breath.`;
  }
  if(N.wx && Date.now() - N.wx.at < 2*3600e3) return `${wxSageLine(N.wx)} (checked a moment ago — say \"new sky\" for a live re-check)`;
  if(!isOnline()) return N.wx ? `Signal's out, so here's the last sky I saw: ${wxSageLine(N.wx)}` : `No internet, so I can't see the sky from here. The walk plan doesn't need it though — and a walk in unknown weather is still a walk.`;
  fetchWeather().then(wx=>botSay(wxSageLine(wx)))
    .catch(()=>botSay(`The sky won't talk — location may be off. You can ask me \"weather in Kampala\" style instead, naming any city.`));
  return `Looking up the real sky where you are — allow the little location ask, and it's here in a moment.`;
}
/* ---- UI ---- */
function renderNet(){
  const dot = $("#net-dot");
  if(dot){ dot.className = "net-dot " + (isOnline() ? "on" : "off"); dot.title = isOnline() ? "Online — live extras active" : "Offline — everything on-device still works"; }
  const txt = isOnline() ? "connected" : "offline mode";
  const s1 = $("#net-status"); if(s1) s1.textContent = txt;
  const s2 = $("#net-status2"); if(s2) s2.textContent = txt;
  const w = $("#net-wis");
  if(w){
    const N = netCfg();
    if(N.wis) w.innerHTML = `<span class="wq">"${esc(N.wis.q)}"</span><span class="wa">— ${esc(N.wis.a)} ${N.wisDay === dayKey() ? "· today" : "· saved"} 🍃</span>`;
    else { const fb = NET_WIS[new Date().getDate() % NET_WIS.length]; w.innerHTML = `<span class="wq">"${esc(fb[0])}"</span><span class="wa">— ${esc(fb[1])} · kept on-device until the network's back 🍃</span>`; }
  }
  renderSky();
}
function renderSky(){
  const out = $("#sky-out"); if(!out) return;
  const N = netCfg();
  if(N.wx){
    const mins = Math.round((Date.now() - N.wx.at)/60000);
    const age = mins < 2 ? "just now" : mins < 60 ? mins + " min ago" : Math.round(mins/60) + " h ago";
    out.innerHTML = `<div class="wx-line">${wxHeadline(N.wx)}</div><div class="wx-note">${wxAdvice(N.wx)}</div><div class="wx-age">checked ${age}${N.wx.label ? " · " + esc(N.wx.label) : ""}${isOnline() ? "" : " · from cache"}</div>`;
  } else out.innerHTML = `<div class="wx-note dim">No reading yet — ${isOnline() ? "tap the button and allow location once. Coordinates go straight to the weather service and are never stored beyond this reading." : "this needs a connection once; after that the last sky stays here offline."}</div>`;
  const b = $("#btn-sky"); if(b) b.disabled = !isOnline();
}
function netCheckUpdate(){
  if(!isOnline()) return toast("No connection — the Serenity you have still works fully", "📴");
  if(!("serviceWorker" in navigator)) return toast("Update checks need the installed/served version", "📦");
  navigator.serviceWorker.getRegistration().then(r=>{
    if(!r) return toast("Open Serenity over http(s) to enable updates", "📦");
    r.update().then(()=>setTimeout(()=>{
      if(r.waiting){ r.waiting.postMessage("SKIP_WAITING"); toast("Updated — reopening Serenity ✨", "🔄"); setTimeout(()=>location.reload(), 900); }
      else toast("You're on the latest Serenity", "✅");
    }, 800));
  }).catch(()=>toast("Update check unavailable here", "📦"));
}
function netReply(line){ if(currentView === "assistant") botSay(line); else sayLoud(line); }
function netBind(){
  if(window._netBound) return; window._netBound = 1;
  window.addEventListener("online", ()=>{ renderNet(); toast("Back online — Serenity refreshed its extras", "🌐"); if(a11y().sr) sayLoud("Back online. Live extras are working again."); netFetchWisdom(false); });
  window.addEventListener("offline", ()=>{ renderNet(); toast("Offline — Serenity keeps working, nothing lost", "📴"); if(a11y().sr) sayLoud("You are offline. Everything in the app still works."); });
  const bs = $("#btn-sky");
  if(bs) bs.onclick = ()=>{
    if(!isOnline()) return toast("Sky check needs a connection — last reading stays visible offline", "📴");
    bs.textContent = "📡 asking the sky…";
    fetchWeather().then(()=>{ bs.textContent = "📡 Check the sky again"; if(a11y().vr) sayLoud(wxSageLine(netCfg().wx)); })
      .catch(e=>{ bs.textContent = "📡 Check the sky before I walk"; toast(e.message === "location denied" ? "Location blocked — ask Sage \"weather in your city\" instead" : "The weather service didn't answer", "🌫️"); });
  };
  const bw = $("#btn-wis-new");
  if(bw) bw.onclick = ()=>{
    if(!isOnline()) return toast("Offline — showing the wisdom already saved here", "📴");
    bw.disabled = true;
    netFreshWisdom().then(x=>{
      bw.disabled = false;
      if(x){ const N = netCfg(); N.wis = x; N.wisDay = dayKey(); save(); renderNet(); if(a11y().vr) sayLoud(x.q + ". " + x.a); }
      else toast("Every source is quiet — the saved wisdom remains", "🍃");
    });
  };
  const bu = $("#btn-net-update"); if(bu) bu.onclick = netCheckUpdate;
  renderNet();
  netFetchWisdom(false);
}


/* ==================== 8g. EASE OF SEEING — vision accessibility ==================== */
function vision(){ if(!state.vision) state.vision = {zoom:100, mode:"light", cb:"none", dys:false, plain:false, flash:true, focus:false, head:false}; return state.vision; }
function applyVision(){
  const V = vision();
  const z = Math.min(200, Math.max(100, +V.zoom || 100));
  try{ document.documentElement.style.zoom = z/100; }catch(e){}
  document.body.classList.toggle("v-dark", V.mode === "dark");
  document.body.classList.toggle("v-hc", V.mode === "hc");
  document.body.classList.toggle("v-dys", !!V.dys);
  document.body.classList.toggle("v-focus", !!V.focus);
  ["prot","deut","trit"].forEach(c=>document.body.classList.toggle("v-cb-"+c, V.cb === c));
  document.documentElement.setAttribute("data-vision", V.mode);
  const meta = document.querySelector('meta[name="theme-color"]');
  if(meta) meta.content = V.mode === "dark" ? "#1D1630" : V.mode === "hc" ? "#000000" : "#7C3AED";
  renderFocusNow();
}
function setVisionMode(mode, speak){
  vision().mode = mode; applyVision(); save(); renderVision();
  const name = mode === "dark" ? "dark mode" : mode === "hc" ? "high contrast mode" : "soft light mode";
  srAnnounce("Switched to " + name + ".");
  if(speak !== false) sayLoud("Switched to " + name + ". " + (mode === "hc" ? "Pure black and white — the hardest edges we can give your eyes." : mode === "dark" ? "Gentle on the eyes at night." : "Back to the light."));
}
function bumpVisionZoom(delta){
  const V = vision();
  V.zoom = Math.min(200, Math.max(100, (+V.zoom || 100) + delta));
  applyVision(); save(); renderVision();
  srAnnounce("Text size " + V.zoom + " percent.");
  sayLoud("Text size is now " + V.zoom + " percent.");
}
function srAnnounce(msg){
  const el = document.getElementById("sr-live"); if(!el) return;
  el.textContent = "";
  setTimeout(()=>{ el.textContent = msg; }, 60);
}
function renderVision(){
  const V = vision();
  const zr = $("#v-zoom"); if(zr) zr.value = Math.min(200, Math.max(100, +V.zoom || 100));
  $$("#vision-chips .tchip").forEach(c=>{
    const on = c.dataset.vmode === V.mode;
    c.classList.toggle("on", on); c.setAttribute("aria-pressed", on ? "true" : "false");
  });
  const pill = $("#vision-state");
  if(pill){
    const bits = [V.mode === "light" ? "standard" : V.mode === "dark" ? "dark" : "contrast"];
    if(+(V.zoom||100) !== 100) bits.push(V.zoom + "%");
    if(V.cb && V.cb !== "none") bits.push("colorblind");
    if(V.dys) bits.push("dyslexia font");
    if(V.plain) bits.push("plain words");
    if(V.focus) bits.push("focus");
    pill.textContent = bits.join(" · ");
  }
  [["v-plain", V.plain], ["v-dys", V.dys], ["v-flash", V.flash !== false], ["v-focus", V.focus], ["v-head", !!V.head]].forEach(p=>{
    const el = document.getElementById(p[0]); if(el) el.checked = !!p[1];
  });
  $$("#cb-chips .tchip").forEach(c=>{
    const on = c.dataset.cb === (V.cb || "none");
    c.classList.toggle("on", on); c.setAttribute("aria-pressed", on ? "true" : "false");
  });
  const hh = $("#head-hint");
  if(hh) hh.textContent = window.DeviceOrientationEvent ? "" : "This device has no motion sensor — head control can't run here.";
}
function visionBind(){
  const zr = $("#v-zoom");
  if(zr && !zr.dataset.bound){ zr.dataset.bound = "1";
    zr.oninput = ()=>{ vision().zoom = +zr.value; applyVision(); };
    zr.onchange = ()=>{ vision().zoom = +zr.value; save(); renderVision(); srAnnounce("Text size " + zr.value + " percent."); };
  }
  const chips = $("#vision-chips");
  if(chips && !chips.dataset.bound){ chips.dataset.bound = "1";
    chips.querySelectorAll(".tchip").forEach(c=>{ c.onclick = ()=>setVisionMode(c.dataset.vmode); });
  }
  const cbMap = { none:["default colours","Back to the app's normal colours."], prot:["protanopia-safe colours","Greys and blues carry the meaning now — reds and greens swapped."], deut:["deuteranopia-safe colours","Greens are replaced with safe blues and oranges."], trit:["tritanopia-safe colours","Blues and yellows shifted so they stay distinct."] };
  const cbc = $("#cb-chips");
  if(cbc && !cbc.dataset.bound){ cbc.dataset.bound = "1";
    cbc.querySelectorAll(".tchip").forEach(c=>{ c.onclick = ()=>{
      vision().cb = c.dataset.cb; applyVision(); save(); renderVision();
      const m = cbMap[vision().cb] || cbMap.none;
      srAnnounce("Using " + m[0] + "."); sayLoud("Using " + m[0] + ". " + m[1]);
    }; });
  }
  const vTog = (id, key, onSay, offSay, after)=>{
    const el = document.getElementById(id); if(!el || el.dataset.bound) return; el.dataset.bound = "1";
    el.onchange = ()=>{
      vision()[key] = el.checked; save();
      if(key === "head"){ el.checked ? headStart() : headStop(); }
      applyVision(); renderVision();
      const say = el.checked ? onSay : offSay;
      if(say){ srAnnounce(say); sayLoud(say); }
      if(after) after(el.checked);
    };
  };
  vTog("v-plain", "plain", "Plain language on. Sage now uses short words and short sentences.", "Plain language off.");
  vTog("v-dys", "dys", "Dyslexia-friendly font on. Letters are wider and lines have more room.", "Dyslexia font off.");
  vTog("v-flash", "flash", "Flash alerts on. The screen edges will glow for notifications.", "Flash alerts off.");
  vTog("v-focus", "focus", "Focus mode on. One gentle step at a time — everything else rests.", "Focus mode off. The full app is back.");
  vTog("v-head", "head", null, "Head control off.");
  const bft = $("#btn-flash-test");
  if(bft && !bft.dataset.bound){ bft.dataset.bound = "1";
    bft.onclick = ()=>{ const seq = ["reminder","care","urgent","done"]; seq.forEach((k,i)=>setTimeout(()=>flashAlertFor(k), i*900)); sayLoud("Testing the flash colors now."); };
  }
  const bss = $("#btn-sos");
  if(bss && !bss.dataset.bound){ bss.dataset.bound = "1"; bss.onclick = openSOS; }
  const bsos = $("#sos-close");
  if(bsos && !bsos.dataset.bound){ bsos.dataset.bound = "1"; bsos.onclick = closeSOS; }
  const bpl = $("#btn-places");
  if(bpl && !bpl.dataset.bound){ bpl.dataset.bound = "1"; bpl.onclick = findCalmPlaces; }
  const bp = $("#btn-sr-page");
  if(bp && !bp.dataset.bound){ bp.dataset.bound = "1";
    bp.onclick = ()=>{
      const view = document.querySelector(".view.active"); if(!view) return;
      const tabLbl = document.querySelector(".tab.active .tab-lbl");
      const title = ((view.querySelector(".view-title")||{}).textContent || (tabLbl&&tabLbl.textContent) || "Serenity").trim();
      const heads = [...view.querySelectorAll("h3")].slice(0,8).map(h=>h.textContent.trim().replace(/\s+/g," ")).filter(Boolean);
      srAnnounce("You are on " + title + (heads.length ? ". Sections: " + heads.join(", ") : "") + ". Use the bottom navigation for home, wellness, Sage, music, journal and more.");
      sayLoud("You are on " + title + (heads.length ? ". Sections: " + heads.join(", ") : "") + ".");
    };
  }
  renderVision();
}

/* ============ 8h. FOR EVERY BODY — plain words, flash, head, focus, SOS, places, visualizer ============ */
const PLAIN_WORDS = [
  [/\boverwhelmed\b/gi,"like too much at once"], [/\banxious\b/gi,"worried"], [/\bexhausted\b/gi,"very tired"],
  [/\bdepressed\b/gi,"really low"], [/\btherapist\b/gi,"talking helper"], [/\bconversation\b/gi,"talk"],
  [/\bappreciate\b/gi,"thank you for"], [/\babsolutely\b/gi,"yes"],
  [/\bdefinitely\b/gi,"for sure"], [/\bhowever\b/gi,"but"], [/\bnavigat(?:e|ing|ion)\b/gi,"work through"],
  [/\bprocessing\b/gi,"working through"], [/\bemotional\b/gi,"feeling"], [/\bmentally\b/gi,"in your head"],
  [/\bphysically\b/gi,"in your body"], [/\bpersistent\b/gi,"keeping coming back"], [/\brecurring\b/gi,"coming back"],
  [/\bstruggling\b/gi,"having a hard time"], [/\bcoping\b/gi,"getting through"], [/\btechnique\b/gi,"way"],
  [/\baffirmation\b/gi,"kind thought"], [/\bsession\b/gi,"time together"], [/\bevidence\b/gi,"proof"],
  [/\bresilien(?:t|ce)\b/gi,"inner strength"], [/\bvulnerability\b/gi,"opening up"], [/\bvulnerable\b/gi,"open"], [/\bdemonstrat\w*\b/gi,"showing"],
  [/\brecommend\b/gi,"suggest"], [/\bopportunity\b/gi,"chance"], [/\bimmediately\b/gi,"right now"],
  [/\bbreathwork\b/gi,"slow breathing"], [/\bgrounding\b/gi,"calming"], [/\bmindfulness\b/gi,"being here now"],
  [/\bgratitude\b/gi,"noticing good things"], [/\broutine\b/gi,"daily plan"], [/\bjournaling\b/gi,"writing it down"]
];
function plainText(txt){
  let out = String(txt);
  PLAIN_WORDS.forEach(p=>{ out = out.replace(p[0], p[1]); });
  out = out.replace(/\s+—\s+/g, ". ").replace(/;\s+/g, ". ").replace(/\.(\S)/g, ". $1");
  out = out.replace(/([a-z])\.\s*([a-z])/g, (m,a,b)=>a + ". " + b.toUpperCase());
  return out;
}

const FLASH_COLORS = { urgent:"#EF4444", reminder:"#8B5CF6", care:"#0EA5E9", done:"#10B981" };
function flashAlert(icon){
  let kind = "care";
  if(/🚨|🆘|⚠️/.test(icon||"")) kind = "urgent";
  else if(/⏰|🔔/.test(icon||"")) kind = "reminder";
  else if(/✅|💧|✨|🌟/.test(icon||"")) kind = "done";
  flashAlertFor(kind);
}
function flashAlertFor(kind){
  if(vision().flash === false) return;
  const el = document.getElementById("flash-veil"); if(!el) return;
  el.style.setProperty("--flash-c", FLASH_COLORS[kind] || FLASH_COLORS.care);
  el.classList.remove("go"); void el.offsetWidth; el.classList.add("go");
  try{ navigator.vibrate && navigator.vibrate(kind === "urgent" ? [250,120,250,120,450] : [140,70,140]); }catch(e){}
}

function renderFocusNow(){
  const card = document.getElementById("focus-card"); if(!card) return;
  const on = !!vision().focus;
  card.hidden = !on; if(!on) return;
  if(!state.todayChecks[dayKey()]) state.todayChecks[dayKey()] = {};
  const done = state.todayChecks[dayKey()];
  const next = TODAY_ITEMS.find(it=>!done[it.id]);
  const step = document.getElementById("focus-step");
  if(step) step.textContent = next ? t(next.k) : "Your list is done. Rest, or sit with Sage a while.";
  const bd = document.getElementById("focus-done"), bo = document.getElementById("focus-open");
  if(bd) bd.onclick = ()=>{
    if(!next){ goto("assistant"); botSay("Everything today is done 🌙 Rest is productive too. I'll be right here if you want to talk."); return; }
    done[next.id] = true; save(); renderTodayList(); renderWidgets(); renderFocusNow();
    toast("Done! One small win 🌟","✨"); srAnnounce("Marked as done. Next: " + (TODAY_ITEMS.find(x=>!done[x.id]) ? t(TODAY_ITEMS.find(x=>!done[x.id]).k) : "all done."));
  };
  if(bo) bo.onclick = ()=>{
    const where = next ? ({journal:"journal", walk:"wellness", breathe:"wellness", eat:"wellness", sleep:"wellness", water:"home"})[next.id] || "assistant" : "assistant";
    goto(where);
  };
}

let head = {on:false, g0:null, p0:null, lastTilt:0, nodAt:0};
function headStart(){
  if(head.on) return true;
  if(!window.DeviceOrientationEvent){
    toast("No motion sensor here — head control needs a phone or tablet","📳");
    vision().head = false; save(); renderVision(); return false;
  }
  const go = ()=>{
    head.on = true; head.g0 = null; head.nodAt = 0;
    window.addEventListener("deviceorientation", headTick);
    srAnnounce("Head control on.");
    sayLoud("Head control on. Keep your head straight, then slowly tilt it left or right to move the highlight. A small nod presses what is highlighted.");
  };
  if(typeof DeviceOrientationEvent.requestPermission === "function"){
    DeviceOrientationEvent.requestPermission().then(s=>{
      if(s === "granted") go();
      else { toast("Motion access declined — head control stays off","📳"); vision().head = false; save(); renderVision(); }
    }).catch(()=>{ vision().head = false; save(); renderVision(); });
  } else go();
  return true;
}
function headStop(){
  if(!head.on) return;
  head.on = false; window.removeEventListener("deviceorientation", headTick);
}
function headTick(e){
  if(e.gamma == null || e.beta == null) return;
  if(head.g0 === null){ head.g0 = e.gamma; head.p0 = e.beta; return; }
  const g = e.gamma - head.g0, b = e.beta - head.p0, now = Date.now();
  if(Math.abs(g) > 15 && now - head.lastTilt > 700){ head.lastTilt = now; headMove(g > 0 ? 1 : -1); return; }
  if(b > 14 && !head.nodAt) head.nodAt = now;
  if(head.nodAt && now - head.nodAt < 1000 && Math.abs(b) < 5){ head.nodAt = 0; headPress(); }
}
function headFocusables(){
  const view = document.querySelector(".view.active") || document;
  const els = [...view.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), [tabindex="0"]')];
  return els.filter(el=>el.offsetParent !== null);
}
function headMove(dir){
  const list = headFocusables(); if(!list.length) return;
  const cur = list.indexOf(document.activeElement);
  const ni = Math.min(list.length-1, Math.max(0, (cur < 0 ? (dir > 0 ? -1 : 0) : cur) + dir));
  const el = list[ni]; try{ el.focus(); }catch(e){ return; }
  const lbl = ((el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\s+/g," ")).slice(0,70);
  srAnnounce(lbl || "Highlighted item");
  try{ el.scrollIntoView({block:"nearest", behavior:"smooth"}); }catch(e){}
}
function headPress(){
  const el = document.activeElement;
  if(el && el.tagName === "BUTTON" || el && (el.onclick || el.classList.contains("tab"))){
    el.click(); sayLoud("Okay.");
  }
}

function openSOS(){
  flashAlertFor("urgent");
  try{ navigator.vibrate && navigator.vibrate([250,120,250,120,450]); }catch(e){}
  const m = document.getElementById("sos-modal"); if(!m) return;
  m.hidden = false; document.body.classList.add("sos-open");
  srAnnounce("Help screen open. Big buttons: call emergency services, talk to Sage, or find your country's helpline.");
  sayLoud("Help is here. The big red button calls emergency services. You are not alone. Whatever this is, it can be met — with people.");
  const bc = document.getElementById("sos-call");
  if(bc) bc.onclick = ()=>{ try{ navigator.vibrate && navigator.vibrate([300,150,300]); }catch(e){} window.location.href = "tel:112"; };
  const bh = document.getElementById("sos-helpline");
  if(bh) bh.onclick = ()=>{ window.open("https://findahelpline.com", "_blank"); };
  const bs = document.getElementById("sos-sage");
  if(bs) bs.onclick = ()=>{
    closeSOS(); goto("assistant");
    botSay("\n\nthank you for trusting me with this. What you're feeling is real pain — and pain this heavy should not be carried alone, and it doesn't have to be forever.\n\nPlease reach a human right now who can stay with you:\n🌍 findahelpline.com — free, confidential helplines in your language and country\n📞 Or your local emergency number.\n\nI'm still right here with you. Can you do one thing for me: drink a glass of water while you find that number? You matter — to me in this little corner of the world, and to people who haven't had the chance to meet you yet.");
  };
  const bx = document.getElementById("sos-close");
  if(bx) bx.onclick = closeSOS;
}
function closeSOS(){
  const m = document.getElementById("sos-modal"); if(m) m.hidden = true;
  document.body.classList.remove("sos-open");
}

function haversineKm(la1,lo1,la2,lo2){
  const R=6371, r=x=>x*Math.PI/180;
  const dLa=r(la2-la1), dLo=r(lo2-lo1);
  const a=Math.sin(dLa/2)**2 + Math.cos(r(la1))*Math.cos(r(la2))*Math.sin(dLo/2)**2;
  return R*2*Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}
function findCalmPlaces(){
  const btn = $("#btn-places"), st = $("#places-state"), out = $("#places-out");
  if(!navigator.geolocation){ st.textContent = "no location"; out.innerHTML = '<p class="muted small">This device won\'t share location. Ask Sage "weather in your city" for a sky check instead.</p>'; return; }
  if(!isOnline()){ st.textContent = "offline"; out.innerHTML = '<p class="muted small">Finding places needs internet. A park you already know counts just as much 💜</p>'; return; }
  btn.disabled = true; st.textContent = "asking the map…";
  out.innerHTML = '<p class="muted small">Looking for parks, gardens and quiet water within a short walk…</p>';
  navigator.geolocation.getCurrentPosition(pos=>{
    const lat = pos.coords.latitude, lon = pos.coords.longitude;
    const q = '[out:json][timeout:20];(node["leisure"~"park|garden|beach"](around:6000,' + lat + ',' + lon + ');way["leisure"~"park|garden"](around:6000,' + lat + ',' + lon + ');node["natural"="beach"](around:9000,' + lat + ',' + lon + ');node["amenity"="place_of_worship"]["quiet"="yes"](around:6000,' + lat + ',' + lon + '););out center 25;';
    fetchJSON("https://overpass-api.de/api/interpreter?data=" + encodeURIComponent(q), 20000).then(j=>{
      btn.disabled = false;
      const seen = {}; const list = [];
      (j.elements||[]).forEach(el=>{
        const la = el.lat || (el.center && el.center.lat), lo = el.lon || (el.center && el.center.lon);
        if(la == null) return;
        const nm = (el.tags && (el.tags.name || el.tags["name:en"])) || (el.tags && el.tags.leisure ? el.tags.leisure.charAt(0).toUpperCase() + el.tags.leisure.slice(1) : "Quiet spot");
        const key = nm.toLowerCase(); if(seen[key]) return; seen[key] = 1;
        list.push({name:nm, lat:la, lon:lo, km:haversineKm(lat,lon,la,lo), kind:(el.tags&&(el.tags.natural||el.tags.leisure))||"park"});
      });
      list.sort((a,b)=>a.km-b.km);
      renderPlaces(list.slice(0,6), st);
    }).catch(()=>{ btn.disabled = false; st.textContent = "map quiet"; out.innerHTML = '<p class="muted small">The map service didn\'t answer. Try again soon — or a familiar green corner works just as well 🍃</p>'; });
  }, ()=>{ btn.disabled = false; st.textContent = "location blocked"; out.innerHTML = '<p class="muted small">Location was blocked. Any safe green place nearby is a calm place — your mind picks the spot, not the map 💜</p>'; }, {timeout:12000, maximumAge:600000});
}
function renderPlaces(list, st){
  const out = $("#places-out");
  if(!list.length){ if(st) st.textContent = "nothing found"; out.innerHTML = '<p class="muted small">No mapped parks in range — but a quiet bench, a shaded street tree, or open sky near you still counts as a calm place.</p>'; return; }
  if(st) st.textContent = list.length + " near you";
  out.innerHTML = list.map(p=>{
    const mins = Math.max(3, Math.round(p.km/0.8*12));
    const icon = /beach|water/.test(p.kind) ? "🌊" : /garden/.test(p.kind) ? "🌷" : "🌳";
    return '<div class="place-row"><span>' + icon + '</span><div class="place-mid"><b>' + esc(p.name) + '</b>' +
      '<span class="muted small"> · about a ' + mins + '-min gentle walk (' + (p.km < 1 ? Math.round(p.km*1000) + " m" : p.km.toFixed(1) + " km") + ')</span></div>' +
      '<a class="pill" target="_blank" rel="noopener" href="https://www.openstreetmap.org/?mlat=' + p.lat.toFixed(5) + '&mlon=' + p.lon.toFixed(5) + '#map=16/' + p.lat.toFixed(5) + '/' + p.lon.toFixed(5) + '">map</a>' +
      '<button class="place-rem" data-name="' + esc(p.name) + '">🔔 remind me</button></div>';
  }).join("");
  out.querySelectorAll(".place-rem").forEach(b=>{ b.onclick = ()=>remindWalkHere(b.dataset.name); });
  if(a11y().vr) sayLoud("Found " + list.length + " calm places near you. The closest is " + list[0].name + ", about a " + Math.max(3, Math.round(list[0].km/0.8*12)) + " minute gentle walk.");
}
function remindWalkHere(name){
  const d = new Date(Date.now()+3600000);
  const time = String(d.getHours()).padStart(2,"0") + ":" + String(d.getMinutes()).padStart(2,"0");
  state.reminders.push({id:"p"+Date.now(), time, icon:"🌳", label:"Gentle walk · " + name, enabled:true, firedOn:""});
  save(); renderReminderList(); renderMiniReminders();
  toast("Gentle walk reminder set for " + time + " 🌳","🔔");
  if(a11y().vr) sayLoud("Reminder set. A gentle walk near " + name + " at " + time + ". The screen will flash purple when it's time.");
}

let vizA = null, vizRAF = 0, vizData = null;
function vizTap(node){
  try{
    const ctx = audioCtx();
    if(!vizA){ vizA = ctx.createAnalyser(); vizA.fftSize = 256; vizA.smoothingTimeConstant = .82; }
    node.connect(vizA);
    setVizActive(true);
  }catch(e){}
}
function setVizActive(on){
  const V = vision();
  if(on && V.viz !== false && !document.getElementById("viz-canvas")) return;
  if(on && V.viz !== false) vizStart(); else vizStop();
}
function vizStart(){
  const cv = document.getElementById("viz-canvas");
  if(!cv || vizRAF) return;
  const g = cv.getContext("2d");
  const draw = ()=>{
    vizRAF = requestAnimationFrame(draw);
    const w = cv.clientWidth || 600, h = cv.clientHeight || 84;
    if(cv.width !== w || cv.height !== h){ cv.width = w; cv.height = h; }
    g.clearRect(0,0,w,h);
    if(vizA){
      if(!vizData) vizData = new Uint8Array(vizA.frequencyBinCount);
      vizA.getByteFrequencyData(vizData);
    }
    const n = 46, bw = w/n;
    for(let i=0;i<n;i++){
      let v;
      if(vizA && vizData) v = vizData[Math.floor(i*vizData.length/n)]/255;
      else v = .12 + .09*Math.sin(i/4 + Date.now()/650) + .05*Math.sin(i/11 + Date.now()/1500);
      const bh = Math.max(3, v*h*.92);
      const grd = g.createLinearGradient(0,h,0,h-bh);
      grd.addColorStop(0,"#7C3AED"); grd.addColorStop(1,"#D8B4FE");
      g.fillStyle = grd;
      g.fillRect(i*bw + bw*.2, h-bh, bw*.6, bh);
    }
  };
  draw();
}
function vizStop(){ if(vizRAF) cancelAnimationFrame(vizRAF); vizRAF = 0; }
function vizToggle(){
  const V = vision();
  V.viz = V.viz === false; save();
  const b = $("#btn-viz"); if(b){ b.textContent = V.viz ? "🎚️ Sound waves: on" : "🎚️ Sound waves: off"; b.setAttribute("aria-pressed", V.viz ? "true":"false"); }
  V.viz ? vizStart() : vizStop();
  srAnnounce(V.viz ? "Sound visualizer on." : "Sound visualizer off.");
  sayLoud(V.viz ? "Sound waves are on. Watch the music move." : "Sound waves are off.");
}
(function bindGlobalA11y(){
  const s = $("#btn-sos"); if(s) s.onclick = openSOS;
  const x = $("#sos-close"); if(x) x.onclick = closeSOS;
  const v = $("#btn-viz"); if(v) v.onclick = vizToggle;
  window.addEventListener("keydown", e=>{ if(e.key === "Escape") closeSOS(); });
})();

function exById(id){ return EXERCISES.find(e=>e.id===id); }
let exCat = "all";
function renderWellness(){
  const strip = $("#week-strip");
  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const todayIdx = (new Date().getDay()+6)%7;
  strip.innerHTML = "";
  days.forEach((d,i)=>{
    const b = document.createElement("button");
    b.textContent = d.slice(0,3);
    if(i===todayIdx) b.classList.add("on");
    b.onclick = ()=>{ strip.querySelectorAll("button").forEach(x=>x.classList.remove("on")); b.classList.add("on"); renderDayPlan(i); };
    strip.appendChild(b);
  });
  renderDayPlan(todayIdx);

  const filt = $("#ex-filter");
  const cats = [["all","🌐 All"],["easy","🚶 Easy cardio"],["yoga","🧘 Yoga & stretch"],["strength","💪 Strength"],["breath","🌬️ Breath & calm"]];
  filt.innerHTML = cats.map(c=>`<button data-cat="${c[0]}" class="${c[0]===exCat?'on':''}">${c[1]}</button>`).join("");
  filt.querySelectorAll("button").forEach(b=> b.onclick = ()=>{ exCat = b.dataset.cat; renderWellness(); });
  renderExList();
}
function renderDayPlan(i){
  const wp = WEEK_PLAN[i];
  $("#day-plan").innerHTML = `<div style="font-weight:800;color:var(--purple-700);margin-bottom:.2rem">${wp.name}</div>` +
    wp.items.map(id=>{ const e = exById(id); return `<div class="dp-row"><span>${e.emoji}</span><span style="flex:1">${e.name}</span><span class="pill">${e.dur} min</span></div>`; }).join("");
}
function renderExList(){
  const list = EXERCISES.filter(e=> exCat==="all" || e.cat===exCat);
  $("#ex-list").innerHTML = list.map(e=>`
    <div class="card ex-card">
      <div class="ex-emoji">${e.emoji}</div>
      <div class="ex-info"><b>${e.name}</b><p>${e.steps[0]}</p>
        <div class="ex-meta"><span class="pill">⏱ ${e.dur} min</span><span class="pill">${e.level}</span></div></div>
      <button class="ex-go" data-ex="${e.id}">${t("start")}</button>
    </div>`).join("");
  $$("#ex-list .ex-go").forEach(b=> b.onclick = ()=> openExercise(b.dataset.ex));
}
let stepTimer = null;
function openExercise(id){
  const e = exById(id);
  openModal(`${e.emoji} ${e.name}`, `<div class="step-modal">
    <p class="muted small">⏱ ${e.dur} min • ${e.level}</p>
    <ol>${e.steps.map(s=>`<li>${s}</li>`).join("")}</ol>
    <div class="tmr"><button class="btn btn-purple" id="tmr-go" style="flex:1">▶ ${t("start")} session timer</button>
    <div class="tmr-num" id="tmr-num">${e.dur}:00</div></div></div>`, box=>{
    let left = e.dur*60, run=false;
    box.querySelector("#tmr-go").onclick = function(){
      run = !run; this.textContent = run ? "⏸ "+t("stop") : "▶ "+t("start");
      if(run){ stepTimer = setInterval(()=>{
        left--; if(left<=0){ clearInterval(stepTimer); stepTimer=null; this.textContent="🎉 done!"; toast(e.name+" complete — proud of you 🌟","🏆");
          botSay(`You finished "${e.name}"${state.name?", "+state.name:""} 🏆 How does your body feel now compared to before? Notice that difference — it's data that you can move, and you did it for yourself.`); }
        box.querySelector("#tmr-num").textContent = String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0");
      },1000); } else clearInterval(stepTimer);
    };
  });
}
$("#btn-breathe2").onclick = startBreathing;
$("#tile-breathe").onclick = startBreathing;

/* ---------- breathing overlay ---------- */
let breathTimer = null;
function startBreathing(){
  $("#breath-overlay").hidden = false;
  let left = 60;
  const word = $("#breath-word"), count = $("#breath-count");
  const seq = [[t("breathIn"),4000],[t("breathHold"),2000],[t("breathOut"),4000]];
  let i = 0;
  word.textContent = seq[0][0];
  clearInterval(breathTimer);
  const cycle = setInterval(()=>{ i=(i+1)%3; word.textContent = seq[i][0]; }, 3333);
  const tick = setInterval(()=>{
    left--; count.textContent = left;
    if(left<=0){ clearInterval(cycle); clearInterval(tick); breathTimer=null; $("#breath-overlay").hidden = true;
      { const L = lum(); if(L.on){ L.events.breaths++; save(); } }
      toast("Well done — one minute of calm 🌬️","🌬️"); }
  }, 1000);
  breathTimer = {cycle, tick};
  $("#breath-close").onclick = ()=>{ clearInterval(cycle); clearInterval(tick); $("#breath-overlay").hidden = true; };
}

/* ============================ 10. MUSIC ============================ */
let mTab = "all", mGenre = "all";
function renderMusic(){
  const row = $("#sound-row");
  row.innerHTML = SOUNDS.map(s=>`<button class="sound-btn" data-sound="${s.id}"><span>${s.icon}</span>${s.label}</button>`).join("");
  row.querySelectorAll(".sound-btn").forEach(b=> b.onclick = ()=> toggleSound(b.dataset.sound, b));
  const chips = $("#theme-chips");
  if(chips){
    chips.innerHTML = THEMES.map(t=>`<button class="tchip ${t.id===(state.theme||"grove")?"on":""}" data-theme="${t.id}">${t.icon} ${t.name}<i>${t.tag}</i></button>`).join("");
    chips.querySelectorAll(".tchip").forEach(b=> b.onclick = ()=> switchTheme(b.dataset.theme));
    const now = $("#theme-now"); if(now) now.textContent = themeById(state.theme).name;
    const sv = $("#theme-vol");
    if(sv){
      sv.value = Math.round((state.themeVol!=null? state.themeVol : .16)*100);
      sv.oninput = ()=> setThemeVol(sv.value/100);
    }
  }
  renderGenres(); renderArtists();
}
function renderGenres(){
  $("#genre-chips").innerHTML = GENRES.map(g=>`<button data-g="${g.id}" class="${g.id===mGenre?'on':''}">${g.label}</button>`).join("");
  $("#genre-chips").querySelectorAll("button").forEach(b=> b.onclick = ()=>{ mGenre = b.dataset.g; renderGenres(); renderArtists(); });
}
function renderArtists(){
  $$("#music-tabs .mtab").forEach(b=> b.classList.toggle("active", b.dataset.mtab===mTab));
  let list = ARTISTS;
  if(mTab==="fav") list = list.filter(a=> state.favs.includes(a.n));
  if(mGenre!=="all") list = list.filter(a=> a.g===mGenre);
  const box = $("#artist-list");
  if(!list.length){ box.innerHTML = `<div class="card"><p class="muted" style="text-align:center">No favourites yet — tap a heart on any artist 🌍</p></div>`; return; }
  box.innerHTML = `<div class="card">` + list.map(a=>`
    <div class="artist-card">
      <div class="artist-face">${a.f}</div>
      <div class="artist-info"><b>${a.n}</b>
        <small>${a.c} • ${a.g}</small><small>${a.d}</small></div>
      <div class="artist-act">
        <button class="fav-heart ${state.favs.includes(a.n)?'on':''}" data-fav="${a.n}">${state.favs.includes(a.n)?'❤️':'🤍'}</button>
        <a href="https://open.spotify.com/search/${encodeURIComponent(a.n)}" target="_blank" rel="noopener">Spotify</a>
        <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(a.n+" music")}" target="_blank" rel="noopener">YouTube</a>
      </div>
    </div>`).join("") + `</div>`;
  box.querySelectorAll(".fav-heart").forEach(b=> b.onclick = ()=>{
    const n = b.dataset.fav;
    state.favs = state.favs.includes(n) ? state.favs.filter(x=>x!==n) : [...state.favs, n];
    save(); toast(state.favs.includes(n) ? t("favAdded") : t("favRemoved"));
    renderArtists();
  });
}
$("#music-tabs").querySelectorAll(".mtab").forEach(b=> b.onclick = ()=>{ mTab = b.dataset.mtab; renderArtists(); });

/* ---------- Web Audio calm sounds ---------- */
let AC = null, activeNodes = {}, activeSound = null;
function audioCtx(){ if(!AC) AC = new (window.AudioContext||window.webkitAudioContext)(); return AC; }
function noiseBuffer(ctx){
  const len = ctx.sampleRate*2, buf = ctx.createBuffer(1,len,ctx.sampleRate), d = buf.getChannelData(0);
  let last = 0;
  for(let i=0;i<len;i++){ const w = Math.random()*2-1; d[i] = (last + 0.02*w)/1.02; last = d[i]; d[i]*=3.5; }
  return buf;
}
function toggleSound(id, btn){
  if(activeSound===id){ stopSound(); return; }
  stopSound();
  const ctx = audioCtx(); if(ctx.state==="suspended") ctx.resume();
  const gain = ctx.createGain(); gain.gain.value = 0; gain.connect(ctx.destination); vizTap(gain);
  const nodes = [gain];
  if(id==="brown" || id==="rain" || id==="ocean" || id==="wind"){
    const src = ctx.createBufferSource(); src.buffer = noiseBuffer(ctx); src.loop = true;
    const flt = ctx.createBiquadFilter();
    if(id==="rain"){ flt.type="bandpass"; flt.frequency.value=1400; flt.Q.value=.6; gain.gain.linearRampToValueAtTime(.28, ctx.currentTime+1); }
    if(id==="brown"){ flt.type="lowpass"; flt.frequency.value=420; gain.gain.linearRampToValueAtTime(.4, ctx.currentTime+1); }
    if(id==="ocean"){ flt.type="lowpass"; flt.frequency.value=520;
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value=.12; lg.gain.value=380;
      lfo.connect(lg); lg.connect(flt.frequency); lfo.start(); nodes.push(lfo);
      gain.gain.linearRampToValueAtTime(.42, ctx.currentTime+1.2); }
    if(id==="wind"){ flt.type="bandpass"; flt.frequency.value=600; flt.Q.value=1.6;
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value=.18; lg.gain.value=420;
      lfo.connect(lg); lg.connect(flt.frequency); lfo.start(); nodes.push(lfo);
      gain.gain.linearRampToValueAtTime(.32, ctx.currentTime+1); }
    src.connect(flt); flt.connect(gain); src.start(); nodes.push(src);
  }
  else if(id==="om"){
    [136.1, 136.1*1.5, 272.2].forEach((fq,i)=>{
      const o = ctx.createOscillator(), g2 = ctx.createGain();
      o.type = i===2 ? "sine" : "triangle"; o.frequency.value = fq;
      g2.gain.value = i===2 ? .04 : .09;
      o.connect(g2); g2.connect(gain); o.start(); nodes.push(o);
    });
    gain.gain.linearRampToValueAtTime(.9, ctx.currentTime+1.5);
  }
  else if(id==="chimes"){
    const notes = [523.25, 587.33, 659.25, 783.99, 880];
    const iv = setInterval(()=>{
      const o = ctx.createOscillator(), g2 = ctx.createGain();
      o.type="sine"; o.frequency.value = notes[Math.floor(Math.random()*notes.length)]*(Math.random()<.3?2:1);
      g2.gain.setValueAtTime(.16, ctx.currentTime);
      g2.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime+2.6);
      o.connect(g2); g2.connect(gain); o.start(); o.stop(ctx.currentTime+2.7);
    }, 900);
    gain.gain.value = 1; nodes.push({stop:()=>clearInterval(iv)});
  }
  activeNodes[id] = nodes; activeSound = id;
  btn.classList.add("on"); $("#sound-status").textContent = "playing " + SOUNDS.find(s=>s.id===id).label;
}
function stopSound(){
  if(!activeSound) return;
  try{ activeNodes[activeSound].forEach(n=>{ if(n.stop) n.stop(); if(n.disconnect) n.disconnect(); }); }catch(e){}
  delete activeNodes[activeSound];
  const b = document.querySelector(`.sound-btn[data-sound="${activeSound}"]`); if(b) b.classList.remove("on");
  activeSound = null; $("#sound-status").textContent = "idle";
}

/* ---------- Theme music — a small library of calm, smooth, deep moods ---------- */
let theme = null;
const THEMES = [
 {id:"grove", name:"Serene Grove", icon:"🌿", tag:"music-box", step:850, wave:"sine", cutoff:1500, peak:.11, decay:2.8,
  pad:["A2","E3"], padG:.04, sub:0,
  mel:["A4","C5","E5",null,null,"D5","C5",null,"A4",null,"E4","G4","A4",null,null,"C5",
       "A4",null,"G4","E4",null,"D4","E4",null,"C5",null,null,"A4","G4","A4",null,null]},
 {id:"deep", name:"Deep River", icon:"🌊", tag:"deep", step:1150, wave:"sine", cutoff:700, peak:.10, decay:4.4,
  pad:["A1","E2"], padG:.07, sub:.05,
  mel:["A3","C4","E4",null,null,"D4","C4",null,"A3",null,"E3","G3","A3",null,null,"C4",
       "A3",null,"G3","E3",null,"D3","E3",null,"C4",null,null,"A3","G3",null,"A3",null,null]},
 {id:"velvet", name:"Velvet Dusk", icon:"🌆", tag:"smooth", step:950, wave:"triangle", cutoff:1100, peak:.075, decay:3.6,
  pad:["F2","C3"], padG:.05, sub:0,
  mel:["F4","A4","C5",null,"D5","C5",null,"A4",null,"G4","A4",null,null,"F4",null,null,
       "C5","A4",null,null,"G4","A4","C5",null,"F5",null,null,"C5",null,"A4","G4",null,"F4",null]},
 {id:"night", name:"Night Rain Hum", icon:"🌧️", tag:"deep", step:1300, wave:"sine", cutoff:560, peak:.09, decay:5.2,
  pad:["D2","A2","F3"], padG:.06, sub:.06, swell:.03,
  mel:["D4","F4",null,null,"A4",null,"G4",null,null,"F4","D4",null,null,null,"C4","D4",
       null,null,"A3",null,null,"C4","D4",null,null,null,"F4",null,"D4",null,null,null]},
 {id:"ocean", name:"Ocean Breath", icon:"🫧", tag:"smooth", step:1200, wave:"sine", cutoff:900, peak:.10, decay:4.6,
  pad:["C3","G3"], padG:.06, sub:0, swell:.035,
  mel:["E4","G4","C5",null,null,"D5","E5",null,"C5",null,"G4","A4",null,null,"G4","E4",
       null,null,"A4","G4",null,null,"C5","D5",null,"E5",null,null,"G4","E4",null,"C5",null]}
];
function themeById(id){ return THEMES.find(x=>x.id===id) || THEMES[0]; }
function nmToFreq(name){
  const notes = {C:0,"C#":1,D:2,"D#":3,E:4,F:5,"F#":6,G:7,"G#":8,A:9,"A#":10,B:11};
  const m = name.match(/^([A-G]#?)(\d)$/);
  return 440 * Math.pow(2, ((notes[m[1]] + 12*(parseInt(m[2])+1)) - 69)/12);
}
function startTheme(soft){
  if(theme && theme.playing) return;
  let ctx; try{ ctx = audioCtx(); }catch(e){ return; }
  const T = themeById(state.theme);
  const vol = (typeof state.themeVol === "number" ? state.themeVol : .16) * (soft ? .65 : 1);
  const master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination); vizTap(master);
  const delay = ctx.createDelay(1); delay.delayTime.value = .42;
  const fb = ctx.createGain(); fb.gain.value = .26;
  const wet = ctx.createGain(); wet.gain.value = .2;
  delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(master);
  const padG = ctx.createGain(); padG.gain.value = T.padG; padG.connect(master);
  if(T.swell){
    const lfo = ctx.createOscillator(); lfo.type="sine"; lfo.frequency.value = .07;
    const lg = ctx.createGain(); lg.gain.value = T.swell;
    lfo.connect(lg); lg.connect(padG.gain); lfo.start(); theme_lfos.push(lfo);
  }
  const pads = T.pad.map(n=>{
    const o = ctx.createOscillator(); o.type="sine"; o.frequency.value = nmToFreq(n);
    const d = ctx.createOscillator(); d.type="sine"; d.frequency.value = .05;
    const dg = ctx.createGain(); dg.gain.value = 1.2;
    d.connect(dg); dg.connect(o.detune); o.connect(padG); o.start(); d.start();
    return [o,d];
  }).flat();
  if(T.sub){
    const s = ctx.createOscillator(); s.type="sine"; s.frequency.value = nmToFreq(T.pad[0]);
    const sg = ctx.createGain(); sg.gain.value = T.sub;
    s.connect(sg); sg.connect(master); s.start(); pads.push(s);
  }
  let step = 0;
  const timer = setInterval(()=>{
    const n = T.mel[step % T.mel.length]; step++;
    if(!n) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(); o.type = T.wave; o.frequency.value = nmToFreq(n);
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = T.cutoff; lp.Q.value = .5;
    const g = ctx.createGain();
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(T.peak, t+.03);
    g.gain.exponentialRampToValueAtTime(.0001, t+T.decay);
    o.connect(lp); lp.connect(g); g.connect(master); g.connect(delay);
    o.start(t); o.stop(t+T.decay+.5);
  }, T.step);
  master.gain.linearRampToValueAtTime(vol, ctx.currentTime+4);
  theme = {playing:true, master, pads, timer, ctx, T};
  if(ctx.state === "suspended") showThemeBtn();
}
let theme_lfos = [];
function stopThemeLfos(){ theme_lfos.forEach(o=>{ try{ o.stop(); }catch(e){} }); theme_lfos = []; }
function showThemeBtn(){ const b = $("#theme-btn"); if(b) b.hidden = false; }
function softenTheme(){ if(theme && theme.playing) theme.master.gain.linearRampToValueAtTime(Math.min(.1, (state.themeVol||.16)), theme.ctx.currentTime+2); }
function setThemeVol(v){
  state.themeVol = v; save();
  if(theme && theme.playing) theme.master.gain.linearRampToValueAtTime(v, theme.ctx.currentTime+.4);
}
function switchTheme(id){
  state.theme = id; save();
  if(theme && theme.playing){ stopTheme(); stopThemeLfos(); setTimeout(()=>startTheme(), 1700); }
  renderMusic();
}
function stopTheme(){
  if(!theme) return;
  const {master, pads, timer, ctx} = theme;
  clearInterval(timer);
  master.gain.linearRampToValueAtTime(0, ctx.currentTime+1.2);
  setTimeout(()=>{ pads.forEach(o=>{ try{ o.stop(); }catch(e){} }); stopThemeLfos(); try{ master.disconnect(); }catch(e){} }, 1500);
  theme = null;
}

/* ============================ 11. JOURNAL ============================ */
let jMood = null;
const JMOODS = ["🌸","😢","😰","😴","🔥","🕊️","😄","🌧️"];
function renderJournal(){
  $("#jmoods").innerHTML = JMOODS.map(m=>`<button data-jm="${m}">${m}</button>`).join("");
  $$("#jmoods button").forEach(b=> b.onclick = ()=>{ jMood = b.dataset.jm; $$("#jmoods button").forEach(x=>x.classList.remove("on")); b.classList.add("on"); });
  $("#btn-save-entry").onclick = saveEntry;
  renderEntries();
  updateStreak();
}
async function saveEntry(){
  const txt = $("#journal-text").value.trim();
  if(!txt){ toast("Write even one line — it counts 🌱","✍️"); return; }
  const title = $("#journal-title").value.trim();
  const entry = {
    id: Date.now(), d: new Date().toLocaleString(), iso: dayKey(), mood: jMood||"🌸",
    title: title ? await encText(title) : null, body: await encText(txt)
  };
  state.journal.unshift(entry); save();
  { const L = lum(); if(L.on){ L.events.entries++; L.moods.push({d:dayKey(), cat:"journal:"+jMood}); if(L.moods.length>400) L.moods.shift(); save(); } }
  $("#journal-text").value = ""; $("#journal-title").value = ""; jMood=null;
  $$("#jmoods button").forEach(x=>x.classList.remove("on"));
  toast(t("entrySaved")); renderEntries(); updateStreak();
  if(state.journal.length===1){
    setTimeout(()=>botSay(`You wrote your very first journal entry${state.name?", "+state.name:""} 🌸 That took courage. Whatever you put on that page, it mattered — and I hope you'll visit this page again tomorrow.`), 900);
  }
}
async function renderEntries(){
  const box = $("#journal-list");
  if(!state.journal.length){ box.innerHTML = `<p class="muted" style="text-align:center;padding:1rem 0">${t("jEmpty")}</p>`; return; }
  box.innerHTML = "";
  for(const e of state.journal.slice(0,30)){
    const wrap = document.createElement("div");
    wrap.className = "jentry";
    wrap.innerHTML = `<div class="jentry-head"><b>${e.mood} <span class="jt">…</span></b><span>${e.d} ${e.body.enc?t("locked"):""}</span></div>
      <p class="jb">…</p><button class="del">${t("delEntry")}</button>`;
    box.appendChild(wrap);
    wrap.querySelector(".jt").textContent = e.title ? await decText(e.title) : (e.body.enc? "🔒" : e.body.v.split(" ")[0].slice(0,24));
    wrap.querySelector(".jb").textContent = await decText(e.body);
    wrap.querySelector(".del").onclick = async ()=>{
      if(!confirm(t("confirmDel"))) return;
      state.journal = state.journal.filter(x=>x.id!==e.id); save(); renderEntries();
    };
  }
}
function updateStreak(){
  const today = dayKey(), yest = new Date(Date.now()-86400000).toISOString().slice(0,10);
  const wroteToday = state.journal.some(e => e.iso === today);
  if(wroteToday && state.streak.last!==today){
    state.streak.count = (state.streak.last===yest ? state.streak.count+1 : 1);
    state.streak.last = today; save();
  }
  $("#j-streak").textContent = state.streak.count>1 ? "🔥 "+state.streak.count+"-day streak" : "🌱 day one";
}

/* ============================ 12. REMINDERS ============================ */
function toMin(hhmm){ const [h,m] = hhmm.split(":").map(Number); return h*60+m; }
function renderMore(){ renderReminderList(); renderReviews(); renderLumen(); renderA11y(); a11yBind(); visionBind();
  const bv=$("#btn-lumen-view"), bc=$("#btn-lumen-clear"), bt=$("#btn-lumen-toggle");
  if(bv) bv.onclick = lumenShowAll; if(bc) bc.onclick = lumenClear; if(bt) bt.onclick = lumenToggle;
}
$("#tile-reminders").onclick = ()=> goto("more");
function renderReminderList(){
  const box = $("#reminder-list");
  const sorted = [...state.reminders].sort((a,b)=>toMin(a.time)-toMin(b.time));
  box.innerHTML = sorted.map(r=>`
    <div class="rem-row" data-id="${r.id}">
      <span class="rem-ico">${r.icon}</span><span class="rm-time">${r.time}</span>
      <span style="flex:1;font-size:.88rem">${esc(r.label)}</span>
      <span class="switch ${r.enabled?'on':''}"></span>
      <button class="del" style="color:#B91C1C;font-size:1rem" title="delete">🗑️</button>
    </div>`).join("");
  box.querySelectorAll(".rem-row").forEach(row=>{
    const id = row.dataset.id;
    row.querySelector(".switch").onclick = ()=>{
      const r = state.reminders.find(x=>x.id===id); r.enabled = !r.enabled; save();
      toast(r.enabled ? t("remSaved") : t("remOff"));
      renderReminderList(); renderMiniReminders();
    };
    row.querySelector(".del").onclick = ()=>{
      state.reminders = state.reminders.filter(x=>x.id!==id); save();
      toast(t("remDel")); renderReminderList(); renderMiniReminders();
    };
  });
}
$("#btn-add-rem").onclick = ()=>{
  const time = $("#rem-time").value, label = $("#rem-label").value.trim();
  if(!time || !label){ toast("Pick a time and a thing 🕐","⏰"); return; }
  state.reminders.push({id:"u"+Date.now(), time, label, icon:"🔔", enabled:true, firedOn:""});
  save(); $("#rem-label").value=""; toast(t("remSaved")); renderReminderList(); renderMiniReminders();
};
function notify(title, body){
  if("Notification" in window && Notification.permission==="granted"){
    try{ new Notification(title, {body, icon:"🪷", tag:"serenity"}); }catch(e){}
  }
  toast(body, "🔔");
}
function startReminderLoop(){
  setInterval(()=>{
    const now = new Date(), cur = now.getHours()*60+now.getMinutes(), dk = dayKey();
    state.reminders.forEach(r=>{
      if(r.enabled && toMin(r.time)===cur && r.firedOn!==dk){
        r.firedOn = dk; save();
        notify("Serenity 🪷", r.icon+" "+r.label);
      }
    });
    renderMiniReminders(); renderWidgets();
  }, 30000);
}
$("#btn-notif-test").onclick = async ()=>{
  if(!("Notification" in window)){ toast(t("notifBlocked")); return; }
  let p = Notification.permission;
  if(p==="default") p = await Notification.requestPermission();
  if(p==="granted"){ notify("Serenity 🪷","You're doing better than you think. Take a breath 💜"); toast(t("notifOk")); }
  else toast(t("notifBlocked"));
};

/* ============================ 13. REVIEWS ============================ */
let pickedStars = 0;
function renderReviews(){
  const all = [...state.reviews, ...SEED_REVIEWS];
  const avg = all.reduce((a,b)=>a+b.stars,0)/all.length;
  $("#rev-avg").textContent = avg.toFixed(1);
  $("#rev-avg-stars").textContent = "★".repeat(Math.round(avg)) + "☆".repeat(5-Math.round(avg));
  $("#rev-count").textContent = all.length + " reviews";
  const mine = state.reviews.concat(SEED_REVIEWS);
  $("#review-list").innerHTML = mine.slice(0,8).map(r=>`
    <div class="review"><div class="rv-head"><b>${r.name}</b><span class="stars">${"★".repeat(r.stars)}${"☆".repeat(5-r.stars)}</span></div>
    <p>${esc(r.text)}</p></div>`).join("");
  $("#star-pick").querySelectorAll("button").forEach(b=>{
    b.classList.toggle("on", parseInt(b.dataset.star) <= pickedStars);
    b.onclick = ()=>{ pickedStars = parseInt(b.dataset.star); renderReviews(); };
  });
}
$("#btn-rev-submit").onclick = ()=>{
  const text = $("#rev-text").value.trim();
  if(!pickedStars){ toast("Tap a star first ⭐"); return; }
  state.reviews.unshift({name:(state.name||"A Serenity friend")+" (you)", stars:pickedStars, text:text||"—", mine:true});
  save(); $("#rev-text").value=""; pickedStars=0;
  toast(t("thanksReview")); renderReviews();
};

/* ============================ 14. TOPBAR: lang & settings ============================ */
$("#btn-lang").onclick = ()=>{
  openModal("🌍 Language", `<div class="lang-grid" id="set-lang"></div>`, box=>{
    const g = box.querySelector("#set-lang");
    LANGS.forEach(l=>{
      const b = document.createElement("button");
      b.innerHTML = `${l.flag} ${l.name}`;
      if(l.code===lang) b.classList.add("on");
      b.onclick = ()=>{ lang = l.code; state.lang = l.code; save(); applyI18n(); pickVoice();
        renderHome(); renderWellness(); renderJournal(); renderMore(); closeModal(); goto(currentView); };
      g.appendChild(b);
    });
  });
};
$("#btn-settings").onclick = ()=>{
  openModal("⚙️ Settings", `
    <div class="set-row"><span>🎵 Theme music</span><button class="btn btn-ghost" style="width:auto;margin:0;padding:.5rem 1rem" id="s-music"></button></div>
    <div class="set-row"><span>🔒 PIN protection</span><button class="btn btn-ghost" style="width:auto;margin:0;padding:.5rem 1rem" id="s-pin">${state.security.pin?"Change":"Set"} PIN</button></div>
    <div class="set-row"><span>🔔 Notifications</span><button class="btn btn-ghost" style="width:auto;margin:0;padding:.5rem 1rem" id="s-notif">Enable / test</button></div>
    <div class="set-row"><span>📦 Export my data</span><button class="btn btn-ghost" style="width:auto;margin:0;padding:.5rem 1rem" id="s-export">Export</button></div>
    <div class="set-row"><span>🧹 Reset everything</span><button class="btn btn-ghost" style="width:auto;margin:0;padding:.5rem 1rem;color:#B91C1C" id="s-reset">Reset</button></div>
    <p class="muted small" style="margin-top:1rem">Serenity v1.0 — everything stays on this device. Made with 💜</p>`,
  box=>{
    const mBtn = box.querySelector("#s-music");
    const mLabel = ()=>{ mBtn.textContent = state.musicOn !== false ? "Playing 🎶" : "Off 🔇"; };
    mLabel();
    mBtn.onclick = ()=>{
      state.musicOn = state.musicOn === false;
      if(state.musicOn){ try{ audioCtx().resume(); startTheme(true); }catch(e){ startTheme(true); } }
      else stopTheme();
      save(); mLabel();
    };
    box.querySelector("#s-notif").onclick = ()=> $("#btn-notif-test").click();
    box.querySelector("#s-export").onclick = ()=>{
      const blob = new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
      a.download = "serenity-data.json"; a.click(); toast(t("dataExported"));
    };
    box.querySelector("#s-reset").onclick = ()=>{ if(confirm("Delete ALL Serenity data on this device? This cannot be undone.")){ localStorage.removeItem(LS_KEY); location.reload(); } };
    box.querySelector("#s-pin").onclick = ()=>{
      openModal("🔒 " + (state.security.pin?"Change":"Set") + " PIN", `
        <input type="password" inputmode="numeric" maxlength="4" id="np1" placeholder="${t("obPinPh")}" style="width:100%;border:2px solid var(--purple-100);border-radius:14px;padding:.8rem;margin-bottom:.6rem">
        <input type="password" inputmode="numeric" maxlength="4" id="np2" placeholder="${t("obPin2Ph")}" style="width:100%;border:2px solid var(--purple-100);border-radius:14px;padding:.8rem">
        <button class="btn btn-purple" id="np-go">Save PIN</button>`, b2=>{
        b2.querySelector("#np-go").onclick = async ()=>{
          const p1 = b2.querySelector("#np1").value, p2 = b2.querySelector("#np2").value;
          if(!/^\d{4}$/.test(p1)){ toast("4 digits, only digits 🔢"); return; }
          if(p1!==p2){ toast("PINs don't match 💜"); return; }
          state.security.salt = b64(crypto.getRandomValues(new Uint8Array(16)));
          state.security.pin = await sha256hex(p1 + "|" + state.security.salt);
          aesKey = await deriveKey(p1); save(); toast(t("pinSet")); closeModal();
        };
      });
    };
  });
};

/* ============================ 15. AUTO-LOCK (background > 3 min) ============================ */
let hideAt = null;
document.addEventListener("visibilitychange", ()=>{
  if(!state.security.pin) return;
  if(document.hidden) hideAt = Date.now();
  else if(hideAt && Date.now()-hideAt > 180000){
    hideAt = null;
    if(voiceOn){ voiceOn = false; $("#btn-voice").classList.remove("on"); stopListening(); if("speechSynthesis" in window) speechSynthesis.cancel(); }
    pinBuf=""; renderPin(); $("#lock").hidden=false;
  }
});
