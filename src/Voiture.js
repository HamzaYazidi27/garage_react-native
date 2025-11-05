export default class Voiture {
  constructor(marque, modele, annee, immatriculation) {
    this.marque = marque;
    this.modele = modele;
    this.annee = annee;
    this.immatriculation = immatriculation;
  }

  toString() {
    return `${this.marque} ${this.modele} (${this.annee}) - ${this.immatriculation}`;
  }
}
