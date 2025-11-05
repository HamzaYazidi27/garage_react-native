import Voiture from './Voiture';

export default class Garage {
  constructor() {
    this.voitures = [];
  }

  ajouter(voiture) {
    this.voitures.push(voiture);
  }

  supprimer(immatriculation) {
    for (let i = 0; i < this.voitures.length; i++) {
      if (this.voitures[i].immatriculation === immatriculation) {
        this.voitures.splice(i, 1);
        break;
      }
    }
  }

  lister() {
    return this.voitures;
  }
}
