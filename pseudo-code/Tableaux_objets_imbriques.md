# TABLEAUX D'OBJETS IMBRIQUÉS

## tousLesPrenoms(personnes)

----- text--
    VARIABLE
 personnes : tableau de { nom: CHAINE, prenom: tableau de CHAINE}
 resultat : tableau de CHAINE 
 personne : OBJET 
 prenom: CHAINE
 
INIT
   
START
   resultat <- [] 
   DEBUT de fonction tousLesPrenom(personnes)

        POUR CHAQUE personne DANS personnes FAIRE

            POUR CHAQUE prenom DANS personne.prenoms FAIRE

            resultat <- resultat + [prenom]

            FIN POUR   
        FIN POUR  
    RETOURNER resultat 
FIN
------

## totalPoints(etudiantes)

----- text--
    VARIABLE
    etudiantes: tableau de {nom: CHAINE, note: tableau de nombre ENTIER }
    resultat: tableau de { nom: CHAINE, total: nombre ENTIER}
    etudiante: OBJET
    total: nombre ENTIER
    note: nombre ENTIER

INIT
    
START
    reusltat <- []
    DEBUT de fonction totalPoints(etudinates)
    POUR CHAQUE etudiante DANS etudiantes FAIRE

        total <- 0
        POUR CHAQUE note DANS etudiante.notes FAIRE
            total <- total + note
        FIN POUR

        resultat <- resultat + [{nom: etudiante.nom, total: total }]
    FIN POUR

    RETOURNER resultat
    
FIN
------

## aMaitriseCompetence(etudiantes, competence)

----- text--
    VARIABLE

    etudiantes : tableau de { nom: chaîne, competences: tableau de chaînes }
    competence : chaîne
    resultat   : tableau de chaînes
    etudiante  : objet
    possede    : booléen

 
INIT
    
START
  resultat <- []
DEBUT de fonction aMaitriserCompetence(etudiantes, competence)

  POUR CHAQUE etudiante DANS etudiantes FAIRE
    possede <- FAUX

    POUR CHAQUE c DANS etudiante.competences FAIRE

      SI c = competence ALORS
        possede <- VRAI
      FIN SI

    FIN POUR

    SI possede = VRAI ALORS
      resultat <- resultat + [etudiante.nom]
    FIN SI

  FIN POUR

  RETOURNER resultat
FIN
------

## projetsEnRetard(projets)

----- text--
    VARIABLE
        projets  : tableau de { nom: chaîne, taches: tableau de { titre, terminee } }
        resultat : tableau de chaînes
        projet   : objet
        enRetard : booléen
        tache    : objet

INIT
     
START
   DEBUT de la fonction projetsEnRetard(projets)
    POUR CHAQUE projet DANS projets FAIRE
    enRetard <- FAUX

        POUR CHAQUE tache DANS projet.taches FAIRE

            SI tache.terminee = FAUX ALORS
            enRetard <- VRAI
            FIN SI

        FIN POUR

        SI enRetard = VRAI ALORS
            resultat <- resultat + [projet.nom]
        FIN SI
  FIN POUR

  RETOURNER resultat
FIN

FIN
------

## resumePromo(etudiantes)


----- text--
    VARIABLE

etudiantes: tableau de { nom: CHAINE, notes: tableau de nombres }
etudiante: objet
note: nombre ENTIER
somme: nombre ENTIER
moyenne: nombre REEL
moyennes: tableau de { nom: CHAINE, moyenne: nombre REEL}
meilleure: CHAINE
moinsBonne: CHAINE
meilleureMoy: nombre REEL
moinsBonneMoy: nombre REEL
sommeMoyennes: nombre REEL

 
INIT
   
START
DEBUT de la fonction resumePromo(etudiantes)

moyennes <- []

  POUR CHAQUE etudiante DANS etudiantes FAIRE
    somme <- 0
    POUR CHAQUE note DANS etudiante.notes FAIRE
      somme <- somme + note
    FIN POUR
    moyenne <- somme / longueur(etudiante.notes)
    moyennes <- moyennes + [{ nom: etudiante.nom, moyenne: moyenne }]
  FIN POUR

  meilleure    <- moyennes[0].nom
  meilleureMoy <- moyennes[0].moyenne
  moinsBonne    <- moyennes[0].nom
  moinsBonneMoy <- moyennes[0].moyenne
  sommeMoyennes <- 0

  POUR CHAQUE mote DANS moyennes FAIRE
    SI m.moyenne > meilleureMoy ALORS
      meilleure    <- m.nom
      meilleureMoy <- m.moyenne
    FIN SI
    SI m.moyenne < moinsBonneMoy ALORS
      moinsBonne    <- m.nom
      moinsBonneMoy <- m.moyenne
    FIN SI
    sommeMoyennes <- sommeMoyennes + m.moyenne
  FIN POUR

  RETOURNER {
    meilleure: meilleure,
    moinsBonne: moinsBonne,
    moyenneGenerale: sommeMoyennes / longueur(moyennes)
  }


   
FIN
------


