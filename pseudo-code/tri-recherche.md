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