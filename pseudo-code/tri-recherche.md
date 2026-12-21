# tri et recherche

## rechercheLineaire(tableau, valeur)

----- text--
    VARIABLE
tableau : TABLEAU
valeur : ENTIER
i : ENTIER
 
INIT

START
Début de la fonction rechercheLineaire(tableau, valeur)

    POUR i de 0 a longueur(tableau) - i FAIRE

        SI tableau = valeur ALORS
        RETOURNE i
        FIN SI

    FIN POUR

    RETOURNE -1
    
FIN
------

## rechercheDict(tableau, valeur)

----- text--
    VARIABLE
tableau : TABLEAU TRIÉ
valeur, gauche, droite, milieu : ENTIER

 
INIT

START
Début de la FONCTION rechercheDict(tableau, valeur)
gauche <- 0
droite <- longueur(tableau) -1

    TANT QUE gauche <= droite FAIRE 

        milieu <- ENTIER((gauche + droite) / 2)
        SI tableau[milieu] === valeur ALORS
            RETOURNER milieu
            
        SINON SI tableau[milieu] < valeur ALORS
            gauche <- milieu + 1 
        SINON 
            droite <- milieu - 1
        FIN SI

    FIN TANT QUE 

    RETOURNE -1
    
FIN
------

## triBulles(tableau)

----- text--
    VARIABLE
tableau : TABLEAU D'ENTIERS
i, j, temp : ENTIER
 
INIT

START
Début de la FONCTION triBulles(tableau)

    POUR i DE 0 A longueur(tableau) - 1
        POUR j DE 0 A longueur(tableau) - i - 2
            SI tableau[j] > tableau[j+1]
            temp ← tableau[j]
            tableau[j] ← tableau[j+1]
            tableau[j+1] ← temp
            FIN SI
            
        FIN POUR
    FIN POUR

    RETOURNE -1
    
FIN
------
