export interface Pole {
  id: string;
  slug: string;
  nom_fr: string;
  nom_en: string;
  description_fr: string;
  description_en: string;
  icone: string;
  responsable: string;
  ordre: number;
}

export interface Article {
  id: string;
  slug: string;
  titre_fr: string;
  titre_en: string;
  contenu_fr: string;
  contenu_en: string;
  image_url: string;
  categorie: 'evenement' | 'publication' | 'formation' | 'annonce';
  auteur: string;
  publie: boolean;
  published_at: string;
  created_at: string;
}

export interface Projet {
  id: string;
  slug: string;
  titre: string;
  description: string;
  pole_id: string;
  pole_nom: string;
  statut: 'en_cours' | 'termine';
  date_debut: string;
  date_fin: string | null;
  image_url: string;
}

export interface ChiffreCle {
  id: string;
  label_fr: string;
  label_en: string;
  valeur: string;
  icone: string;
}

export interface MembreCA {
  id: string;
  nom: string;
  role: string;
  photo_url: string;
  ordre: number;
}

export interface Membre {
  id: string;
  nom: string;
  email: string;
  telephone: string;
  ville: string;
  date_naissance: string;
  niveau_etudes: string;
  domaine_expertise: string;
  pole_id: string;
  motivation: string;
  statut: 'en_attente' | 'approuve' | 'refuse';
  created_at: string;
}