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

 
INIT
    AFFICHER 
    lIRE 
START
   
FIN
------

## resumePromo(etudiantes)


----- text--
    VARIABLE

 
INIT
    AFFICHER 
    lIRE 
START
   
FIN
------


