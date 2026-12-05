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

 
INIT
    AFFICHER 
    lIRE 
START
   
FIN
------

## aMaitriseCompetence(etudiantes, competence)

----- text--
    VARIABLE

 
INIT
    AFFICHER 
    lIRE 
START
   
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


