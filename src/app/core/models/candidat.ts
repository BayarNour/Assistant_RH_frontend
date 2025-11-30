export interface Candidat {
  id?: number;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  competences: string;
  resume?: string;
  experience: string;
  formation: string;
  posteRecherche: string;
  cheminFichierCV?: string;
  dateAjout?: string;
}