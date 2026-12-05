import { tousLesPrenoms, totalPoints, aMaitriseCompetence, projetsEnRetard, resumePromo } from "./06-imbriques.js"

// À ce stade tu sais écrire des tests complets.
// Écris tes propres describe et it pour chaque fonction.
// Pense aux cas limites : tableau vide, aucun résultat, un seul élément.

describe("tousLesPrenoms", () => {
  it("Retourne un tableau plat contenant tous les prénoms.", () => {
    expect(tousLesPrenoms([{ nom: "Lovelace", prenoms: ["Ada", "Augusta"] },
    { nom: "Hopper", prenoms: ["Grace"] }])).toEqual(["Ada", "Augusta", "Grace"]);
  });
  it("Retourne un tableau vide si l'entrée est vide", () => {
    expect(tousLesPrenoms([])).toEqual([]);
  });
});

describe("totalPoints", () => {
  it("Retourne un tableau de { nom, total } avec le total des notes de chaque étudiante", () => {
    expect(totalPoints([{ nom: "Ada", notes: [12, 15, 18] }, { nom: "Grace", notes: [10, 14] }]))
    .toEqual([{ nom: "Ada", total: 45 }, { nom: "Grace", total: 24 }])
  });
  it("Retourne un tableau vide si l'entrée est vide", () => {
    expect(totalPoints([])).toEqual([]);
  });
});

describe("aMaitriseCompetence", () => {
  it.todo("à compléter")
})

describe("projetsEnRetard", () => {
  it.todo("à compléter")
})

describe("resumePromo", () => {
  it.todo("à compléter")
})
