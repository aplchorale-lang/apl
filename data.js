/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║   APL — ANTSAM-PIDERAN'NY LANITRA                       ║
 * ║   data.js — Source unique de toutes les données du site  ║
 * ╠══════════════════════════════════════════════════════════╣
 * ║  Pour modifier le site : changez les valeurs ici.        ║
 * ║  Pour ajouter un concert/actu/photo : ajoutez un objet   ║
 * ║  dans le tableau correspondant ci-dessous.               ║
 * ║  Ou utilisez /admin pour une interface visuelle.         ║
 * ╚══════════════════════════════════════════════════════════╝
 */

const APL = {

  // ────────────────────────────────────────────────────────
  // CONFIG — informations générales de la chorale
  // ────────────────────────────────────────────────────────
  config: {
    nom:        "Antsam-Pideran'ny Lanitra",
    sigle:      "APL",
    slogan:     "La Musique Classique dans l'Âme Malagasy",
    credo:      "Hivavaka aho, … ary hampivavaka",
    fondation:  "29 Septembre 2001",
    directeur:  "Jean Jacques RANDRIANARIMANANA",
    adresse:    "Lot B 294 Andranomanalina, Isotry – Antananarivo 101, Madagascar",
    chapelle:   "Chapelle Saint Michel Amparibe",
    email:      "choeurapl@gmail.com",
    email2:     "randriajj@yahoo.fr",
    tel:        ["+261 33 41 203 19", "+261 33 06 980 61", "+261 34 85 071 06"],
    tel_france: "+33 6 69 31 13 99",
    facebook:   "https://www.facebook.com/apl.antsampiderannylanitra/",
    youtube:    "https://www.youtube.com/results?search_query=apl+chorale+madagascar",

    // Photo du directeur → mettez le fichier dans /images/
    directeur_photo: "",

    // Image de fond de la page d'accueil → mettez le fichier dans /images/
    hero_image: "",
  },

  // ────────────────────────────────────────────────────────
  // ALBUMS — les 5 jaquettes sont dans /images/albums/
  //
  // ⚠️  POUR UTILISER VOS JAQUETTES GOOGLE DRIVE :
  //     1. Ouvrez chaque photo dans Google Drive
  //     2. Clic droit → "Obtenir le lien" → "Tout le monde"
  //     3. Copiez l'ID (la partie entre /d/ et /view dans l'URL)
  //     4. Remplacez album1_id, album2_id… ci-dessous
  //        OU mettez les fichiers dans /images/albums/
  //        et nommez-les album1.jpg, album2.jpg, etc.
  // ────────────────────────────────────────────────────────
  albums: [
    {
      numero:     1,
      titre:      "Premier Album",
      annee:      2006,
      format:     "CD Audio",
      // Image : fichier local OU lien Google Drive public
      // Pour Drive : "https://drive.google.com/uc?export=view&id=VOTRE_ID_ICI"
      image:      "images/albums/album1.jpg",
      description:"10 cantiques liturgiques catholiques. Le tout premier enregistrement de la chorale APL.",
      disponible: "Librairie Saint Paul Analakely · Librairie Catholique Antanimena"
    },
    {
      numero:     2,
      titre:      "Deuxième Album",
      annee:      2009,
      format:     "CD Audio + VCD",
      image:      "images/albums/album2.jpg",
      description:"10 cantiques catholiques malgaches. Premier format double avec clip vidéo officiel.",
      disponible: "Librairie Saint Paul Analakely · Librairie Catholique Antanimena"
    },
    {
      numero:     3,
      titre:      "Troisième Album",
      annee:      2010,
      format:     "CD Audio + VCD",
      image:      "images/albums/album3.jpg",
      description:"10 cantiques liturgiques avec arrangements orchestraux enrichis.",
      disponible: "Librairie Saint Paul Analakely · Librairie Catholique Antanimena"
    },
    {
      numero:     4,
      titre:      "Quatrième Album",
      annee:      2011,
      format:     "CD Audio + VCD",
      image:      "images/albums/album4.jpg",
      description:"10 cantiques et compositions originales de Jean Jacques Randrianarimanana.",
      disponible: "Librairie Saint Paul Analakely · Librairie Catholique Antanimena"
    },
    {
      numero:     5,
      titre:      "Cinquième Album",
      annee:      2014,
      format:     "CD Audio + VCD",
      image:      "images/albums/album5.jpg",
      description:"10 cantiques et œuvres originales. Le plus abouti musicalement, avec arrangements symphoniques.",
      disponible: "Librairie Saint Paul Analakely · Librairie Catholique Antanimena"
    }
  ],

  // ────────────────────────────────────────────────────────
  // CONCERTS
  // statut : "upcoming" (à venir) | "past" (passé)
  // ────────────────────────────────────────────────────────
  concerts: [
    {
      titre:       "Concert de Noël 2023 — Les Grands Classiques",
      date:        "2023-12-17",
      heure:       "15h00",
      lieu:        "Chapelle Saint-Michel Amparibe",
      ville:       "Antananarivo",
      description: "Concert autour du Psaume 30. Chants de Noël et œuvres liturgiques classiques en deux parties.",
      statut:      "past",
      gratuit:     true,
      image:       "",
      lien_fb:     "https://www.facebook.com/apl.antsampiderannylanitra/"
    },
    {
      titre:       "Concert de Noël 2015 — L'Amour devient chair",
      date:        "2015-12-20",
      heure:       "14h00",
      lieu:        "ECAR Saint Vincent de Paul, Ambatonilita",
      ville:       "Antananarivo",
      description: "Concert de Noël annuel, entrée libre pour tous.",
      statut:      "past",
      gratuit:     true,
      image:       "",
      lien_fb:     ""
    },
    {
      titre:       "Psaumes de la Paix — Grand Concert Symphonique",
      date:        "2012-08-19",
      heure:       "18h00",
      lieu:        "Cathédrale Marie Immaculée Andohalo",
      ville:       "Antananarivo",
      description: "Concert symphonique orchestré par Jean Jacques Randrianarimanana, avec les orchestres Camérata et Musikanto.",
      statut:      "past",
      gratuit:     false,
      image:       "",
      lien_fb:     ""
    },
    {
      titre:       "Hymne d'accueil des Reliques de Saint Don Bosco",
      date:        "2012-08-26",
      heure:       "10h00",
      lieu:        "Stade de Mahamasina",
      ville:       "Antananarivo",
      description: "Hymne officiel composé et orchestré par Jean Jacques Randrianarimanana pour ce grand événement national.",
      statut:      "past",
      gratuit:     true,
      image:       "",
      lien_fb:     ""
    },
    {
      titre:       "Comédie Musicale — L'Enfant Prodigue",
      date:        "2012-07-15",
      heure:       "14h00",
      lieu:        "Tranompokonolona Isotry",
      ville:       "Antananarivo",
      description: "Co-produite avec le STKRZO Andravoahangy Fivavahana. Grand succès.",
      statut:      "past",
      gratuit:     false,
      image:       "",
      lien_fb:     ""
    },
    {
      titre:       "Concert de Noël — Cantiques 100% malgaches",
      date:        "2012-12-23",
      heure:       "14h00",
      lieu:        "ECAR Saint François d'Assise, Andravoahangy",
      ville:       "Antananarivo",
      description: "Compositions entièrement en malgache, 2 parties. Entrée libre.",
      statut:      "past",
      gratuit:     true,
      image:       "",
      lien_fb:     ""
    }
  ],

  // ────────────────────────────────────────────────────────
  // ACTUALITÉS
  // Pour ajouter : copiez un bloc et modifiez-le
  // categorie : "Annonce"|"Concert"|"Événement"|"Album"|"Prix & Distinctions"
  // ────────────────────────────────────────────────────────
  actualites: [
    {
      titre:    "Concert de Noël 2023 — Les Grands Classiques",
      date:     "2023-12-01",
      categorie:"Concert",
      image:    "",
      resume:   "La chorale APL vous invite à son concert de Noël annuel autour du thème du Psaume 30, à la Chapelle Saint-Michel Amparibe.",
      contenu:  `<p>La chorale APL vous convie chaleureusement à son <strong>concert de Noël 2023</strong> intitulé <em>Les Grands Classiques</em>.</p>
<p>Au programme : le Psaume 30, des chants de Noël traditionnels et des œuvres liturgiques classiques, en deux parties.</p>
<ul>
  <li>📍 Chapelle Saint-Michel Amparibe, Antananarivo</li>
  <li>📅 17 Décembre 2023 à 15h00</li>
  <li>🎟 Entrée libre</li>
</ul>
<p>La chorale sera dirigée par Jean Jacques RANDRIANARIMANANA. Venez nombreux !</p>`,
      epingle:  true
    },
    {
      titre:    "L'APL fête ses 20 ans d'existence",
      date:     "2021-09-29",
      categorie:"Événement",
      image:    "",
      resume:   "Le 29 septembre 2021, la chorale APL célèbre 20 ans de musique classique au service de l'évangélisation à Madagascar.",
      contenu:  `<p>Vingt ans après sa fondation dans le quartier de Manarintsoa Atsimo, la chorale <strong>Antsam-Pideran'ny Lanitra</strong> fête deux décennies de chant choral catholique à Madagascar.</p>
<p>Depuis 2001, sous la direction de <strong>Jean Jacques RANDRIANARIMANANA</strong>, l'APL a :</p>
<ul>
  <li>Produit <strong>5 albums</strong> CD Audio + VCD</li>
  <li>Participé à des <strong>centaines d'événements liturgiques</strong></li>
  <li>Formé des <strong>dizaines de jeunes choristes</strong></li>
  <li>Chanté pour la béatification du <strong>Pape Jean Paul II</strong> à Madagascar</li>
  <li>Composé l'hymne officiel des <strong>Reliques de Saint Don Bosco</strong></li>
</ul>`,
      epingle:  false
    },
    {
      titre:    "5e Album disponible en librairie",
      date:     "2014-06-01",
      categorie:"Album",
      image:    "images/albums/album5.jpg",
      resume:   "Le cinquième album de la chorale APL est désormais disponible à la Librairie Saint Paul Analakely et à la Librairie Catholique Antanimena.",
      contenu:  `<p>La chorale APL sort son <strong>5e album</strong> en format CD Audio + VCD.</p>
<p>Composé de 10 cantiques et œuvres originales, il représente l'aboutissement musical de 13 années de travail.</p>
<p><strong>En vente :</strong></p>
<ul>
  <li>Librairie Saint Paul Analakely, Antananarivo</li>
  <li>Librairie Catholique Antanimena, Antananarivo</li>
  <li>Quelques librairies provinciales</li>
</ul>`,
      epingle:  false
    },
    {
      titre:    "L'APL chante pour les Reliques de Saint Don Bosco",
      date:     "2012-08-26",
      categorie:"Prix & Distinctions",
      image:    "",
      resume:   "La chorale APL a été choisie pour interpréter l'hymne officiel d'accueil des Reliques de Saint Don Bosco à Mahamasina devant des milliers de fidèles.",
      contenu:  `<p>Le 26 août 2012, lors du pèlerinage des reliques de Saint Don Bosco à Madagascar (16 août – 6 septembre 2012), la chorale APL a été choisie pour chanter l'<strong>hymne officiel d'accueil</strong> à Mahamasina, Antananarivo.</p>
<p>Cet hymne a été composé et orchestré spécialement pour l'occasion par <strong>Jean Jacques RANDRIANARIMANANA</strong>, directeur de la chorale.</p>
<p>Un moment historique pour toute la communauté catholique de Madagascar.</p>`,
      epingle:  false
    }
  ],

  // ────────────────────────────────────────────────────────
  // GALERIE PHOTOS
  // Mettez vos photos dans /images/galerie/
  // Ou utilisez des liens Google Drive publics :
  // "https://drive.google.com/uc?export=view&id=VOTRE_ID"
  // ────────────────────────────────────────────────────────
  galerie: [
    {
      titre:       "Répétitions & Vie de la chorale",
      date:        "2023-01-01",
      description: "Moments du quotidien et répétitions hebdomadaires",
      photos: [
        // Ajoutez vos photos ici, exemple :
        // { image: "images/galerie/repetition1.jpg", legende: "Répétition du samedi matin" },
        // { image: "https://drive.google.com/uc?export=view&id=VOTRE_ID", legende: "Avec le chef de chœur" },
      ]
    },
    {
      titre:       "Concert de Noël 2023",
      date:        "2023-12-17",
      description: "Les Grands Classiques — Chapelle Saint-Michel Amparibe",
      photos: [
        // { image: "images/galerie/noel2023-1.jpg", legende: "Entrée en scène" },
        // { image: "images/galerie/noel2023-2.jpg", legende: "Le chœur en action" },
      ]
    },
    {
      titre:       "Grands Concerts & Événements historiques",
      date:        "2012-08-19",
      description: "Psaumes de la Paix · Reliques de Saint Don Bosco · Béatification Jean Paul II",
      photos: [
        // { image: "images/galerie/psaumes2012.jpg", legende: "Concert Psaumes de la Paix — Andohalo 2012" },
      ]
    }
  ],

  // ────────────────────────────────────────────────────────
  // VIDÉOS
  // Pour YouTube : copiez l'ID de la vidéo
  //   URL :  https://youtube.com/watch?v=ABC123def456
  //   ID  :  ABC123def456
  // ────────────────────────────────────────────────────────
  videos: [
    {
      titre:      "APL — Extrait Concert de Noël 2023",
      date:       "2023-12-17",
      youtube_id: "",   // ← Mettez ici l'ID YouTube
      url_fb:     "https://www.facebook.com/apl.antsampiderannylanitra/videos",
      description:"Extrait du concert Les Grands Classiques",
      categorie:  "Concert"
    },
    {
      titre:      "APL — Psaumes de la Paix (Andohalo 2012)",
      date:       "2012-08-19",
      youtube_id: "",   // ← Mettez ici l'ID YouTube
      url_fb:     "https://www.facebook.com/apl.antsampiderannylanitra/videos",
      description:"Grand concert symphonique avec Camérata & Musikanto",
      categorie:  "Concert"
    }
  ]

};

// ── Helpers internes ─────────────────────────────────────
function fmtDate(str) {
  if (!str) return "";
  const d = new Date(str + "T00:00:00");
  return d.toLocaleDateString("fr-FR", { day:"numeric", month:"long", year:"numeric" });
}

function fmtDay(str) {
  return new Date(str + "T00:00:00").toLocaleDateString("fr-FR", { day:"numeric" });
}

function fmtMonth(str) {
  return new Date(str + "T00:00:00").toLocaleDateString("fr-FR", { month:"short", year:"numeric" });
}

// Renvoie l'URL d'une image avec fallback placeholder
function imgSrc(path, fallback) {
  return path || fallback || "";
}
