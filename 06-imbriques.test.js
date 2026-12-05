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
  it("Retourne les noms des étudiantes qui ont la compétence demandée", () => {
    expect(aMaitriseCompetence([
      { nom: "Ada", competences: ["HTML", "CSS", "JS"] }, 
      { nom: "Grace", competences: ["HTML", "Python"] }], "JS"))
      .toEqual(["Ada"])
  });
  it("Retourne un tableau vide si personne ne l'a.", () => {
    expect(
      aMaitriseCompetence([
        { nom: "Ada", competences: ["HTML"] }], "Rust")).toEqual([]);
  });
});

describe("projetsEnRetard", () => {
  it("Retourne les noms des projets qui ont au moins une tâche non terminée", () => {
    expect(projetsEnRetard([
    { nom: "Adapage", taches: [{ titre: "HTML", terminee: true }, { titre: "CSS", terminee: false }] },
    { nom: "AdaQuiz", taches: [{ titre: "JSON", terminee: true }]}]))
    .toEqual(["Adapage"])
  });
   it("Retourne un tableau vide si tout est terminé.", () => {
    expect(
      projetsEnRetard([
        {nom: "AdaQuiz", taches: [{ titre: "JSON", terminee: true }],},
      ]))
      .toEqual([]);
  });
 
})
describe("resumePromo", () => {
  it("Retourne meilleure, moinsBonne et moyenneGenerale", () => {
    expect(resumePromo([
    { nom: "Ada", notes: [18, 16, 20] },
    { nom: "Grace", notes: [12, 14, 10] },
    { nom: "Alan", notes: [15, 15, 15] }
    ]))
    .toEqual({ meilleure: "Ada", moinsBonne: "Grace", moyenneGenerale: 15 })
  });
  
})
