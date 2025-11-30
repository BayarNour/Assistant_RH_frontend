import { Candidat } from "./candidat";
import { Poste } from "./poste";

export interface Evaluation {
  id?: number;
  candidat?: Candidat;
  poste?: Poste;
  candidatId?: number;
  posteId?: number;
  scoreCorrespondance: number;
  analyse: string;
  pointsForts: string;
  pointsFaibles: string;
  dateEvaluation?: string;
}