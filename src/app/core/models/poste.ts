export interface Poste {
  id?: number;
  titre: string;
  description: string;
  competencesRequises: string;
  experienceRequise: string;
  typeContrat: string;
  localisation: string;
  dateCreation?: string;
}