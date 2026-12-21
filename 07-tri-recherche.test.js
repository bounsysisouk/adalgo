import { rechercheLineaire, rechercheDict, triBulles, rechercheNative, triNatif, myIncludes, myIndexOf, myStartsWith } from "./07-tri-recherche.js"

// Fichier de test vide — tu écris tout.
// Pour chaque fonction, pense à tester :
// - le cas normal
// - la valeur absente / tableau vide
// - les cas limites (premier élément, dernier élément, un seul élément)

describe("rechercheLineaire", () => {
  it("Retourne l'indice de la valeur dans le tableau", () => {
    expect(rechercheLineaire([3, 7, 2, 9], 7)).toBe(1);
  })
   it("Retourne -1 si la valeur est absente du tableau", () => {
    expect(rechercheLineaire([3, 7, 2, 9], 5)).toBe(-1);
  })
   it("Retourne -1 si le tableau est vide", () => {
    expect(rechercheLineaire([])).toBe(-1);
  })
  it("Retourne -1 si un mauvaizs type est entrer", () => {
    expect(rechercheLineaire([3, 7, 2, 9], "5")).toBe(-1);
  }) 
  it("Retourne la premiere occurence en cas de doublons", () => {
    expect(rechercheLineaire([3, 7, 2, 2, 9], 2)).toBe(2);
  }) 
});

describe("rechercheDict", () => {
  it("Retourne la valeur dans un tableau trié", () => {
    expect(rechercheDict([1, 3, 5, 7, 9], 7)).toBe(3);
  })
  it("Retourne -1 si la valeur est absente", () => {
    expect(rechercheDict([1, 3, 5, 7, 9], 4)).toBe(-1);
  })
  it("Retourne -1 si la valeur est vide", () => {
    expect(rechercheDict([], 4)).toBe(-1);
  })
  it("Retourne le premier element", () => {
    expect(rechercheDict([1, 3, 5, 7, 9], 1)).toBe(0);
  })
  it("Retourne le deernier element", () => {
    expect(rechercheDict([1, 3, 5, 7, 9], 9)).toBe(4);
  })
});

describe("triBulles", () => {
  it("Trie un tableau desordonné", () => {
    expect(triBulles([5, 3, 8, 1, 9, 2])).toEqual([1, 2, 3, 5, 8, 9]);
  })
  it("Ne modifie pas le tableau original", () => {
    const original = [5, 3, 1];
    triBulles(original);
    expect(original).toEqual([5, 3, 1]);
  })
  it("gère un tableau deja trié", () => {
    expect(triBulles([1, 2 , 3])).toEqual([1, 2, 3]);
  })
  it("Gère un tableau vide ", () => {
    expect(triBulles([])).toEqual([]);
  })
  it("Gère les doublons", () => {
    expect(triBulles([3, 1, 2, 1])).toEqual([1, 1, 2, 3]);
  })
});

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
