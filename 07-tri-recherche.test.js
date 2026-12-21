import { rechercheLineaire, rechercheDict, triBulles, rechercheNative, triNatif, myIncludes, myIndexOf, myStartsWith } from "./07-tri-recherche.js"

// Fichier de test vide — tu écris tout.
// Pour chaque fonction, pense à tester :
// - le cas normal
// - la valeur absente / tableau vide
// - les cas limites (premier élément, dernier élément, un seul élément)

describe("rechercheLineaire", () => {
  it("Retourne l'indice de la valeur dans le tableau", () => {
    expect(rechercheLineaire([3, 7, 2, 9], 7)).toEqual[1];
  })
   it("Retourne -1 si la valeur est absente du tableau", () => {
    expect(rechercheLineaire([3, 7, 2, 9], 5)).toEqual[-1];
  })
   it("Retourne 'entrer des valeurs' si le tableau est vide", () => {
    expect(rechercheLineaire([])).toEqual["entrer des valeurs"];
  })
  it("Retourne 'mauvais type entrer' si un mauvaizs type est entrer", () => {
    expect(rechercheLineaire([3, 7, 2, 9], "5")).toEqual["mauvais type entrer"];
  }) 
  it("Retourne la premiere occurence en cas de doublons", () => {
    expect(rechercheLineaire([3, 7, 2, 2, 9], 2)).toEqual[2];
  }) 
});

describe("rechercheDict", () => {
  it.todo("à compléter")
})

describe("triBulles", () => {
  it.todo("à compléter")
})

describe("rechercheNative", () => {
  it.todo("à compléter")
})

describe("triNatif", () => {
  it.todo("à compléter")
})

describe("myIncludes", () => {
  it.todo("à compléter")
})

describe("myIndexOf", () => {
  it.todo("à compléter")
})

describe("myStartsWith", () => {
  it.todo("à compléter")
})
