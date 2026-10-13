export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      actualites: {
        Row: {
          action_suggeree: string | null
          analyse_ia: string | null
          categorie: string | null
          cluster_id: string | null
          confiance_ia: number | null
          contenu: string | null
          created_at: string
          date_publication: string | null
          entites_entreprises: string[] | null
          entites_personnes: string[] | null
          id: string
          impact_ansut: string | null
          importance: number | null
          pilier_id: string | null
          piliers: string[]
          pourquoi_important: string | null
          resume: string | null
          score_pertinence: number | null
          sentiment: number | null
          source_id: string | null
          source_nom: string | null
          source_type: string | null
          source_url: string | null
          tags: string[] | null
          titre: string
        }
        Insert: {
          action_suggeree?: string | null
          analyse_ia?: string | null
          categorie?: string | null
          cluster_id?: string | null
          confiance_ia?: number | null
          contenu?: string | null
          created_at?: string
          date_publication?: string | null
          entites_entreprises?: string[] | null
          entites_personnes?: string[] | null
          id?: string
          impact_ansut?: string | null
          importance?: number | null
          pilier_id?: string | null
          piliers?: string[]
          pourquoi_important?: string | null
          resume?: string | null
          score_pertinence?: number | null
          sentiment?: number | null
          source_id?: string | null
          source_nom?: string | null
          source_type?: string | null
          source_url?: string | null
          tags?: string[] | null
          titre: string
        }
        Update: {
          action_suggeree?: string | null
          analyse_ia?: string | null
          categorie?: string | null
          cluster_id?: string | null
          confiance_ia?: number | null
          contenu?: string | null
          created_at?: string
          date_publication?: string | null
          entites_entreprises?: string[] | null
          entites_personnes?: string[] | null
          id?: string
          impact_ansut?: string | null
          importance?: number | null
          pilier_id?: string | null
          piliers?: string[]
          pourquoi_important?: string | null
          resume?: string | null
          score_pertinence?: number | null
          sentiment?: number | null
          source_id?: string | null
          source_nom?: string | null
          source_type?: string | null
          source_url?: string | null
          tags?: string[] | null
          titre?: string
        }
        Relationships: [
          {
            foreignKeyName: "actualites_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "sources_media"
            referencedColumns: ["id"]
          },
        ]
      }
      actualites_feedback: {
        Row: {
          actualite_id: string
          created_at: string | null
          feedback: string
          id: string
          raison: string | null
          user_id: string
        }
        Insert: {
          actualite_id: string
          created_at?: string | null
          feedback: string
          id?: string
          raison?: string | null
          user_id: string
        }
        Update: {
          actualite_id?: string
          created_at?: string | null
          feedback?: string
          id?: string
          raison?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "actualites_feedback_actualite_id_fkey"
            columns: ["actualite_id"]
            isOneToOne: false
            referencedRelation: "actualites"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_audit_logs: {
        Row: {
          action: string
          admin_id: string
          created_at: string
          details: Json | null
          id: string
          ip_address: string | null
          target_user_id: string | null
        }
        Insert: {
          action: string
          admin_id: string
          created_at?: string
          details?: Json | null
          id?: string
          ip_address?: string | null
          target_user_id?: string | null
        }
        Update: {
          action?: string
          admin_id?: string
          created_at?: string
          details?: Json | null
          id?: string
          ip_address?: string | null
          target_user_id?: string | null
        }
        Relationships: []
      }
      alertes: {
        Row: {
          created_at: string
          id: string
          lue: boolean | null
          message: string | null
          niveau: string
          reference_id: string | null
          reference_type: string | null
          titre: string
          traitee: boolean | null
          type: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          lue?: boolean | null
          message?: string | null
          niveau: string
          reference_id?: string | null
          reference_type?: string | null
          titre: string
          traitee?: boolean | null
          type: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          lue?: boolean | null
          message?: string | null
          niveau?: string
          reference_id?: string | null
          reference_type?: string | null
          titre?: string
          traitee?: boolean | null
          type?: string
          user_id?: string | null
        }
        Relationships: []
      }
      analyses_visuelles: {
        Row: {
          auteur: string | null
          created_at: string | null
          id: string
          image_url: string
          logos_detectes: string[] | null
          pertinence_ansut: boolean | null
          plateforme: string | null
          resultat_analyse: Json | null
          score_pertinence: number | null
          source_url: string | null
        }
        Insert: {
          auteur?: string | null
          created_at?: string | null
          id?: string
          image_url: string
          logos_detectes?: string[] | null
          pertinence_ansut?: boolean | null
          plateforme?: string | null
          resultat_analyse?: Json | null
          score_pertinence?: number | null
          source_url?: string | null
        }
        Update: {
          auteur?: string | null
          created_at?: string | null
          id?: string
          image_url?: string
          logos_detectes?: string[] | null
          pertinence_ansut?: boolean | null
          plateforme?: string | null
          resultat_analyse?: Json | null
          score_pertinence?: number | null
          source_url?: string | null
        }
        Relationships: []
      }
      audit_consultations: {
        Row: {
          action: string
          created_at: string
          id: string
          ip_address: string | null
          metadata: Json | null
          resource_id: string | null
          resource_type: string
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          resource_id?: string | null
          resource_type: string
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          resource_id?: string | null
          resource_type?: string
          user_id?: string | null
        }
        Relationships: []
      }
      categories_veille: {
        Row: {
          actif: boolean | null
          code: string
          couleur: string | null
          created_at: string
          description: string | null
          id: string
          nom: string
          priorite: number | null
          quadrant_default: string | null
        }
        Insert: {
          actif?: boolean | null
          code: string
          couleur?: string | null
          created_at?: string
          description?: string | null
          id?: string
          nom: string
          priorite?: number | null
          quadrant_default?: string | null
        }
        Update: {
          actif?: boolean | null
          code?: string
          couleur?: string | null
          created_at?: string
          description?: string | null
          id?: string
          nom?: string
          priorite?: number | null
          quadrant_default?: string | null
        }
        Relationships: []
      }
      collectes_log: {
        Row: {
          created_at: string
          duree_ms: number | null
          erreur: string | null
          id: string
          mots_cles_utilises: string[] | null
          nb_resultats: number | null
          rejets_qualite: Json
          sources_utilisees: string[] | null
          statut: string
          type: string
        }
        Insert: {
          created_at?: string
          duree_ms?: number | null
          erreur?: string | null
          id?: string
          mots_cles_utilises?: string[] | null
          nb_resultats?: number | null
          rejets_qualite?: Json
          sources_utilisees?: string[] | null
          statut: string
          type: string
        }
        Update: {
          created_at?: string
          duree_ms?: number | null
          erreur?: string | null
          id?: string
          mots_cles_utilises?: string[] | null
          nb_resultats?: number | null
          rejets_qualite?: Json
          sources_utilisees?: string[] | null
          statut?: string
          type?: string
        }
        Relationships: []
      }
      commentaires_fil: {
        Row: {
          auteur: string | null
          auteur_influent: boolean
          contenu: string
          created_at: string
          date_commentaire: string
          fil_id: string
          id: string
          saisi_par: string | null
          sentiment: number | null
        }
        Insert: {
          auteur?: string | null
          auteur_influent?: boolean
          contenu: string
          created_at?: string
          date_commentaire?: string
          fil_id: string
          id?: string
          saisi_par?: string | null
          sentiment?: number | null
        }
        Update: {
          auteur?: string | null
          auteur_influent?: boolean
          contenu?: string
          created_at?: string
          date_commentaire?: string
          fil_id?: string
          id?: string
          saisi_par?: string | null
          sentiment?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "commentaires_fil_fil_id_fkey"
            columns: ["fil_id"]
            isOneToOne: false
            referencedRelation: "fils_sociaux"
            referencedColumns: ["id"]
          },
        ]
      }
      config_seuils: {
        Row: {
          cle: string
          description: string | null
          id: string
          updated_at: string
          updated_by: string | null
          valeur: Json
        }
        Insert: {
          cle: string
          description?: string | null
          id?: string
          updated_at?: string
          updated_by?: string | null
          valeur: Json
        }
        Update: {
          cle?: string
          description?: string | null
          id?: string
          updated_at?: string
          updated_by?: string | null
          valeur?: Json
        }
        Relationships: []
      }
      contenus_valides: {
        Row: {
          actif: boolean | null
          categorie: string | null
          contenu: string
          created_at: string | null
          expire_at: string | null
          hashtags: string[] | null
          id: string
          image_url: string | null
          titre: string
          type: string | null
          updated_at: string | null
          utilise_count: number | null
          valide_par: string | null
        }
        Insert: {
          actif?: boolean | null
          categorie?: string | null
          contenu: string
          created_at?: string | null
          expire_at?: string | null
          hashtags?: string[] | null
          id?: string
          image_url?: string | null
          titre: string
          type?: string | null
          updated_at?: string | null
          utilise_count?: number | null
          valide_par?: string | null
        }
        Update: {
          actif?: boolean | null
          categorie?: string | null
          contenu?: string
          created_at?: string | null
          expire_at?: string | null
          hashtags?: string[] | null
          id?: string
          image_url?: string | null
          titre?: string
          type?: string | null
          updated_at?: string | null
          utilise_count?: number | null
          valide_par?: string | null
        }
        Relationships: []
      }
      conversations_ia: {
        Row: {
          created_at: string
          id: string
          messages: Json | null
          titre: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          messages?: Json | null
          titre?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          messages?: Json | null
          titre?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      diffusion_logs: {
        Row: {
          canal: string
          contenu_type: string
          created_at: string
          destinataires_count: number
          details: Json | null
          echec_count: number
          id: string
          message: string | null
          succes_count: number
        }
        Insert: {
          canal: string
          contenu_type?: string
          created_at?: string
          destinataires_count?: number
          details?: Json | null
          echec_count?: number
          id?: string
          message?: string | null
          succes_count?: number
        }
        Update: {
          canal?: string
          contenu_type?: string
          created_at?: string
          destinataires_count?: number
          details?: Json | null
          echec_count?: number
          id?: string
          message?: string | null
          succes_count?: number
        }
        Relationships: []
      }
      diffusion_programmation: {
        Row: {
          actif: boolean
          canal: string
          contenu_type: string
          created_at: string
          dernier_envoi: string | null
          destinataires: Json
          frequence: string
          heure_envoi: string
          id: string
          jours_envoi: number[] | null
          prochain_envoi: string | null
          updated_at: string
        }
        Insert: {
          actif?: boolean
          canal: string
          contenu_type?: string
          created_at?: string
          dernier_envoi?: string | null
          destinataires?: Json
          frequence?: string
          heure_envoi?: string
          id?: string
          jours_envoi?: number[] | null
          prochain_envoi?: string | null
          updated_at?: string
        }
        Update: {
          actif?: boolean
          canal?: string
          contenu_type?: string
          created_at?: string
          dernier_envoi?: string | null
          destinataires?: Json
          frequence?: string
          heure_envoi?: string
          id?: string
          jours_envoi?: number[] | null
          prochain_envoi?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      dossiers: {
        Row: {
          auteur_id: string | null
          categorie: string
          contenu: string | null
          created_at: string
          id: string
          resume: string | null
          statut: string
          titre: string
          updated_at: string
        }
        Insert: {
          auteur_id?: string | null
          categorie?: string
          contenu?: string | null
          created_at?: string
          id?: string
          resume?: string | null
          statut?: string
          titre: string
          updated_at?: string
        }
        Update: {
          auteur_id?: string | null
          categorie?: string
          contenu?: string | null
          created_at?: string
          id?: string
          resume?: string | null
          statut?: string
          titre?: string
          updated_at?: string
        }
        Relationships: []
      }
      echo_metrics: {
        Row: {
          created_at: string | null
          gap_media: string | null
          id: string
          influenceurs_citant: string[] | null
          nb_citations_influenceurs: number | null
          nb_reprises_presse: number | null
          portee_estimee: number | null
          publication_id: string | null
          recommandation_ia: string | null
          score_resonance: number | null
          sources_reprises: string[] | null
        }
        Insert: {
          created_at?: string | null
          gap_media?: string | null
          id?: string
          influenceurs_citant?: string[] | null
          nb_citations_influenceurs?: number | null
          nb_reprises_presse?: number | null
          portee_estimee?: number | null
          publication_id?: string | null
          recommandation_ia?: string | null
          score_resonance?: number | null
          sources_reprises?: string[] | null
        }
        Update: {
          created_at?: string | null
          gap_media?: string | null
          id?: string
          influenceurs_citant?: string[] | null
          nb_citations_influenceurs?: number | null
          nb_reprises_presse?: number | null
          portee_estimee?: number | null
          publication_id?: string | null
          recommandation_ia?: string | null
          score_resonance?: number | null
          sources_reprises?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "echo_metrics_publication_id_fkey"
            columns: ["publication_id"]
            isOneToOne: false
            referencedRelation: "publications_institutionnelles"
            referencedColumns: ["id"]
          },
        ]
      }
      editorial_qualifications: {
        Row: {
          actualite_id: string | null
          ai_version: number | null
          category: string
          content_key: string
          created_at: string
          date_source: string
          date_verified: boolean
          editorial_date: string | null
          evidence: Json
          id: string
          is_ansut_voice: boolean
          is_institutional: boolean
          limitations: string[]
          primary_theme: string | null
          publication_id: string | null
          qualification_method: string
          qualified_at: string
          rules_version: number
          secondary_themes: string[]
          updated_at: string
        }
        Insert: {
          actualite_id?: string | null
          ai_version?: number | null
          category?: string
          content_key: string
          created_at?: string
          date_source?: string
          date_verified?: boolean
          editorial_date?: string | null
          evidence?: Json
          id?: string
          is_ansut_voice?: boolean
          is_institutional?: boolean
          limitations?: string[]
          primary_theme?: string | null
          publication_id?: string | null
          qualification_method?: string
          qualified_at?: string
          rules_version?: number
          secondary_themes?: string[]
          updated_at?: string
        }
        Update: {
          actualite_id?: string | null
          ai_version?: number | null
          category?: string
          content_key?: string
          created_at?: string
          date_source?: string
          date_verified?: boolean
          editorial_date?: string | null
          evidence?: Json
          id?: string
          is_ansut_voice?: boolean
          is_institutional?: boolean
          limitations?: string[]
          primary_theme?: string | null
          publication_id?: string | null
          qualification_method?: string
          qualified_at?: string
          rules_version?: number
          secondary_themes?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "editorial_qualifications_actualite_id_fkey"
            columns: ["actualite_id"]
            isOneToOne: false
            referencedRelation: "actualites"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "editorial_qualifications_publication_id_fkey"
            columns: ["publication_id"]
            isOneToOne: false
            referencedRelation: "publications_institutionnelles"
            referencedColumns: ["id"]
          },
        ]
      }
      evenements_strategiques: {
        Row: {
          boost_actif: boolean | null
          categorie: string | null
          created_at: string | null
          date_debut: string
          date_fin: string
          description: string | null
          frequence_boost: string | null
          id: string
          importance: number | null
          lieu: string | null
          mots_cles: string[] | null
          nom: string
          updated_at: string | null
        }
        Insert: {
          boost_actif?: boolean | null
          categorie?: string | null
          created_at?: string | null
          date_debut: string
          date_fin: string
          description?: string | null
          frequence_boost?: string | null
          id?: string
          importance?: number | null
          lieu?: string | null
          mots_cles?: string[] | null
          nom: string
          updated_at?: string | null
        }
        Update: {
          boost_actif?: boolean | null
          categorie?: string | null
          created_at?: string | null
          date_debut?: string
          date_fin?: string
          description?: string | null
          frequence_boost?: string | null
          id?: string
          importance?: number | null
          lieu?: string | null
          mots_cles?: string[] | null
          nom?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      fils_sociaux: {
        Row: {
          alerte_generee: boolean
          auteur_publication: string | null
          contexte: string | null
          created_at: string
          derniere_evaluation: string | null
          id: string
          plateforme: string
          signale_par: string | null
          statut: string
          titre: string | null
          tonalite_globale: number | null
          updated_at: string
          url: string
        }
        Insert: {
          alerte_generee?: boolean
          auteur_publication?: string | null
          contexte?: string | null
          created_at?: string
          derniere_evaluation?: string | null
          id?: string
          plateforme?: string
          signale_par?: string | null
          statut?: string
          titre?: string | null
          tonalite_globale?: number | null
          updated_at?: string
          url: string
        }
        Update: {
          alerte_generee?: boolean
          auteur_publication?: string | null
          contexte?: string | null
          created_at?: string
          derniere_evaluation?: string | null
          id?: string
          plateforme?: string
          signale_par?: string | null
          statut?: string
          titre?: string | null
          tonalite_globale?: number | null
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      flux_actualites: {
        Row: {
          actualite_id: string
          created_at: string
          flux_id: string
          id: string
          notifie: boolean | null
          score_match: number | null
        }
        Insert: {
          actualite_id: string
          created_at?: string
          flux_id: string
          id?: string
          notifie?: boolean | null
          score_match?: number | null
        }
        Update: {
          actualite_id?: string
          created_at?: string
          flux_id?: string
          id?: string
          notifie?: boolean | null
          score_match?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "flux_actualites_actualite_id_fkey"
            columns: ["actualite_id"]
            isOneToOne: false
            referencedRelation: "actualites"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "flux_actualites_flux_id_fkey"
            columns: ["flux_id"]
            isOneToOne: false
            referencedRelation: "flux_veille"
            referencedColumns: ["id"]
          },
        ]
      }
      flux_veille: {
        Row: {
          actif: boolean | null
          alerte_email: boolean | null
          alerte_push: boolean | null
          categories_ids: string[] | null
          created_at: string
          description: string | null
          frequence_digest: string | null
          id: string
          importance_min: number | null
          mots_cles: string[] | null
          nom: string
          quadrants: string[] | null
          updated_at: string
          user_id: string
        }
        Insert: {
          actif?: boolean | null
          alerte_email?: boolean | null
          alerte_push?: boolean | null
          categories_ids?: string[] | null
          created_at?: string
          description?: string | null
          frequence_digest?: string | null
          id?: string
          importance_min?: number | null
          mots_cles?: string[] | null
          nom: string
          quadrants?: string[] | null
          updated_at?: string
          user_id: string
        }
        Update: {
          actif?: boolean | null
          alerte_email?: boolean | null
          alerte_push?: boolean | null
          categories_ids?: string[] | null
          created_at?: string
          description?: string | null
          frequence_digest?: string | null
          id?: string
          importance_min?: number | null
          mots_cles?: string[] | null
          nom?: string
          quadrants?: string[] | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      influenceurs_metier: {
        Row: {
          actif: boolean | null
          categorie: string | null
          created_at: string | null
          derniere_activite: string | null
          fonction: string | null
          id: string
          identifiant: string
          nom: string
          organisation: string | null
          pays: string | null
          plateforme: string
          score_pertinence: number | null
          url_profil: string | null
        }
        Insert: {
          actif?: boolean | null
          categorie?: string | null
          created_at?: string | null
          derniere_activite?: string | null
          fonction?: string | null
          id?: string
          identifiant: string
          nom: string
          organisation?: string | null
          pays?: string | null
          plateforme?: string
          score_pertinence?: number | null
          url_profil?: string | null
        }
        Update: {
          actif?: boolean | null
          categorie?: string | null
          created_at?: string | null
          derniere_activite?: string | null
          fonction?: string | null
          id?: string
          identifiant?: string
          nom?: string
          organisation?: string | null
          pays?: string | null
          plateforme?: string
          score_pertinence?: number | null
          url_profil?: string | null
        }
        Relationships: []
      }
      institutional_sources: {
        Row: {
          created_at: string
          date_document: string | null
          id: string
          reference: string | null
          titre: string
          type: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          date_document?: string | null
          id?: string
          reference?: string | null
          titre: string
          type?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          date_document?: string | null
          id?: string
          reference?: string | null
          titre?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      knowledge_evidence: {
        Row: {
          cible_id: string
          cible_type: string
          created_at: string
          date_document: string | null
          id: string
          localisation: string | null
          methode_extraction: string
          source_id: string | null
          texte_origine: string | null
        }
        Insert: {
          cible_id: string
          cible_type: string
          created_at?: string
          date_document?: string | null
          id?: string
          localisation?: string | null
          methode_extraction?: string
          source_id?: string | null
          texte_origine?: string | null
        }
        Update: {
          cible_id?: string
          cible_type?: string
          created_at?: string
          date_document?: string | null
          id?: string
          localisation?: string | null
          methode_extraction?: string
          source_id?: string | null
          texte_origine?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_evidence_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "institutional_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      matinale_jobs: {
        Row: {
          created_at: string
          created_by: string | null
          error: string | null
          finished_at: string | null
          id: string
          params: Json
          progress: number
          result: Json | null
          started_at: string | null
          status: string
          step: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          error?: string | null
          finished_at?: string | null
          id?: string
          params?: Json
          progress?: number
          result?: Json | null
          started_at?: string | null
          status?: string
          step?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          error?: string | null
          finished_at?: string | null
          id?: string
          params?: Json
          progress?: number
          result?: Json | null
          started_at?: string | null
          status?: string
          step?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      mentions: {
        Row: {
          auteur: string | null
          contenu: string
          created_at: string
          date_mention: string | null
          est_critique: boolean | null
          id: string
          score_influence: number | null
          sentiment: number | null
          source: string | null
          source_url: string | null
          suggestion_reaction: string | null
          traite: boolean | null
        }
        Insert: {
          auteur?: string | null
          contenu: string
          created_at?: string
          date_mention?: string | null
          est_critique?: boolean | null
          id?: string
          score_influence?: number | null
          sentiment?: number | null
          source?: string | null
          source_url?: string | null
          suggestion_reaction?: string | null
          traite?: boolean | null
        }
        Update: {
          auteur?: string | null
          contenu?: string
          created_at?: string
          date_mention?: string | null
          est_critique?: boolean | null
          id?: string
          score_influence?: number | null
          sentiment?: number | null
          source?: string | null
          source_url?: string | null
          suggestion_reaction?: string | null
          traite?: boolean | null
        }
        Relationships: []
      }
      mots_cles_veille: {
        Row: {
          actif: boolean | null
          alerte_auto: boolean | null
          categorie_id: string | null
          created_at: string
          id: string
          mot_cle: string
          quadrant: string | null
          score_criticite: number | null
          updated_at: string
          variantes: string[] | null
        }
        Insert: {
          actif?: boolean | null
          alerte_auto?: boolean | null
          categorie_id?: string | null
          created_at?: string
          id?: string
          mot_cle: string
          quadrant?: string | null
          score_criticite?: number | null
          updated_at?: string
          variantes?: string[] | null
        }
        Update: {
          actif?: boolean | null
          alerte_auto?: boolean | null
          categorie_id?: string | null
          created_at?: string
          id?: string
          mot_cle?: string
          quadrant?: string | null
          score_criticite?: number | null
          updated_at?: string
          variantes?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "mots_cles_veille_categorie_id_fkey"
            columns: ["categorie_id"]
            isOneToOne: false
            referencedRelation: "categories_veille"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_destinataires: {
        Row: {
          actif: boolean | null
          created_at: string | null
          derniere_reception: string | null
          email: string
          frequence: string | null
          id: string
          nb_receptions: number | null
          nom: string | null
          type: string
          updated_at: string | null
        }
        Insert: {
          actif?: boolean | null
          created_at?: string | null
          derniere_reception?: string | null
          email: string
          frequence?: string | null
          id?: string
          nb_receptions?: number | null
          nom?: string | null
          type?: string
          updated_at?: string | null
        }
        Update: {
          actif?: boolean | null
          created_at?: string | null
          derniere_reception?: string | null
          email?: string
          frequence?: string | null
          id?: string
          nb_receptions?: number | null
          nom?: string | null
          type?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      newsletter_programmation: {
        Row: {
          actif: boolean | null
          cible_defaut: string | null
          created_at: string | null
          delai_rappel_heures: number | null
          derniere_generation: string | null
          emails_rappel: string[] | null
          frequence: string
          heure_envoi: string | null
          id: string
          jour_envoi: number | null
          prochain_envoi: string | null
          ton_defaut: string | null
          updated_at: string | null
        }
        Insert: {
          actif?: boolean | null
          cible_defaut?: string | null
          created_at?: string | null
          delai_rappel_heures?: number | null
          derniere_generation?: string | null
          emails_rappel?: string[] | null
          frequence?: string
          heure_envoi?: string | null
          id?: string
          jour_envoi?: number | null
          prochain_envoi?: string | null
          ton_defaut?: string | null
          updated_at?: string | null
        }
        Update: {
          actif?: boolean | null
          cible_defaut?: string | null
          created_at?: string | null
          delai_rappel_heures?: number | null
          derniere_generation?: string | null
          emails_rappel?: string[] | null
          frequence?: string
          heure_envoi?: string | null
          id?: string
          jour_envoi?: number | null
          prochain_envoi?: string | null
          ton_defaut?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      newsletters: {
        Row: {
          cible: string
          contenu: Json
          created_at: string | null
          date_debut: string
          date_envoi: string | null
          date_envoi_programme: string | null
          date_fin: string
          date_rappel: string | null
          date_validation: string | null
          genere_par: string | null
          html_complet: string | null
          html_court: string | null
          html_social: string | null
          id: string
          nb_destinataires: number | null
          numero: number
          periode: string
          programmation_active: boolean | null
          rappel_envoye: boolean | null
          statut: string
          template: string | null
          ton: string
          updated_at: string | null
          valide_par: string | null
        }
        Insert: {
          cible?: string
          contenu?: Json
          created_at?: string | null
          date_debut: string
          date_envoi?: string | null
          date_envoi_programme?: string | null
          date_fin: string
          date_rappel?: string | null
          date_validation?: string | null
          genere_par?: string | null
          html_complet?: string | null
          html_court?: string | null
          html_social?: string | null
          id?: string
          nb_destinataires?: number | null
          numero: number
          periode?: string
          programmation_active?: boolean | null
          rappel_envoye?: boolean | null
          statut?: string
          template?: string | null
          ton?: string
          updated_at?: string | null
          valide_par?: string | null
        }
        Update: {
          cible?: string
          contenu?: Json
          created_at?: string | null
          date_debut?: string
          date_envoi?: string | null
          date_envoi_programme?: string | null
          date_fin?: string
          date_rappel?: string | null
          date_validation?: string | null
          genere_par?: string | null
          html_complet?: string | null
          html_court?: string | null
          html_social?: string | null
          id?: string
          nb_destinataires?: number | null
          numero?: number
          periode?: string
          programmation_active?: boolean | null
          rappel_envoye?: boolean | null
          statut?: string
          template?: string | null
          ton?: string
          updated_at?: string | null
          valide_par?: string | null
        }
        Relationships: []
      }
      part_de_voix: {
        Row: {
          created_at: string | null
          gap_analyse: string | null
          id: string
          mois: string
          nb_articles_presse: number | null
          nb_mentions_social: number | null
          nb_publications_ansut: number | null
          periode: string
          ratio_earned_owned: number | null
          recommandation_ia: string | null
          top_sujets_ansut: Json | null
          top_sujets_presse: Json | null
        }
        Insert: {
          created_at?: string | null
          gap_analyse?: string | null
          id?: string
          mois: string
          nb_articles_presse?: number | null
          nb_mentions_social?: number | null
          nb_publications_ansut?: number | null
          periode: string
          ratio_earned_owned?: number | null
          recommandation_ia?: string | null
          top_sujets_ansut?: Json | null
          top_sujets_presse?: Json | null
        }
        Update: {
          created_at?: string | null
          gap_analyse?: string | null
          id?: string
          mois?: string
          nb_articles_presse?: number | null
          nb_mentions_social?: number | null
          nb_publications_ansut?: number | null
          periode?: string
          ratio_earned_owned?: number | null
          recommandation_ia?: string | null
          top_sujets_ansut?: Json | null
          top_sujets_presse?: Json | null
        }
        Relationships: []
      }
      permissions_registry: {
        Row: {
          category: string
          code: string
          created_at: string | null
          description: string | null
          display_order: number | null
          id: string
          label_fr: string
        }
        Insert: {
          category: string
          code: string
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          id?: string
          label_fr: string
        }
        Update: {
          category?: string
          code?: string
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          id?: string
          label_fr?: string
        }
        Relationships: []
      }
      perplexity_cache: {
        Row: {
          citations: Json
          content: string | null
          created_at: string
          expires_at: string
          hits: number
          id: string
          model: string
          query_hash: string
          query_text: string
          updated_at: string
        }
        Insert: {
          citations?: Json
          content?: string | null
          created_at?: string
          expires_at: string
          hits?: number
          id?: string
          model: string
          query_hash: string
          query_text: string
          updated_at?: string
        }
        Update: {
          citations?: Json
          content?: string | null
          created_at?: string
          expires_at?: string
          hits?: number
          id?: string
          model?: string
          query_hash?: string
          query_text?: string
          updated_at?: string
        }
        Relationships: []
      }
      personnalites: {
        Row: {
          actif: boolean | null
          alertes_config: Json | null
          bio: string | null
          categorie: string | null
          cercle: number | null
          created_at: string
          derniere_activite: string | null
          derniere_mesure_spdi: string | null
          fonction: string | null
          id: string
          niveau_alerte: string | null
          nom: string
          notes: string | null
          organisation: string | null
          pays: string | null
          photo_url: string | null
          prenom: string | null
          reseaux: Json | null
          score_influence: number | null
          score_spdi_actuel: number | null
          sources_suivies: Json | null
          sous_categorie: string | null
          suivi_spdi_actif: boolean | null
          tags: string[] | null
          tendance_spdi: string | null
          thematiques: string[] | null
          zone: string | null
        }
        Insert: {
          actif?: boolean | null
          alertes_config?: Json | null
          bio?: string | null
          categorie?: string | null
          cercle?: number | null
          created_at?: string
          derniere_activite?: string | null
          derniere_mesure_spdi?: string | null
          fonction?: string | null
          id?: string
          niveau_alerte?: string | null
          nom: string
          notes?: string | null
          organisation?: string | null
          pays?: string | null
          photo_url?: string | null
          prenom?: string | null
          reseaux?: Json | null
          score_influence?: number | null
          score_spdi_actuel?: number | null
          sources_suivies?: Json | null
          sous_categorie?: string | null
          suivi_spdi_actif?: boolean | null
          tags?: string[] | null
          tendance_spdi?: string | null
          thematiques?: string[] | null
          zone?: string | null
        }
        Update: {
          actif?: boolean | null
          alertes_config?: Json | null
          bio?: string | null
          categorie?: string | null
          cercle?: number | null
          created_at?: string
          derniere_activite?: string | null
          derniere_mesure_spdi?: string | null
          fonction?: string | null
          id?: string
          niveau_alerte?: string | null
          nom?: string
          notes?: string | null
          organisation?: string | null
          pays?: string | null
          photo_url?: string | null
          prenom?: string | null
          reseaux?: Json | null
          score_influence?: number | null
          score_spdi_actuel?: number | null
          sources_suivies?: Json | null
          sous_categorie?: string | null
          suivi_spdi_actif?: boolean | null
          tags?: string[] | null
          tendance_spdi?: string | null
          thematiques?: string[] | null
          zone?: string | null
        }
        Relationships: []
      }
      personnalites_mentions: {
        Row: {
          created_at: string | null
          id: string
          mention_id: string
          personnalite_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          mention_id: string
          personnalite_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          mention_id?: string
          personnalite_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "personnalites_mentions_mention_id_fkey"
            columns: ["mention_id"]
            isOneToOne: false
            referencedRelation: "mentions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "personnalites_mentions_personnalite_id_fkey"
            columns: ["personnalite_id"]
            isOneToOne: false
            referencedRelation: "personnalites"
            referencedColumns: ["id"]
          },
        ]
      }
      piliers_strategiques: {
        Row: {
          actif: boolean
          ansut_porteur: boolean
          code: string
          created_at: string
          id: string
          mots_cles: string[]
          nom: string
          objectif: string | null
          ordre: number
          projets_ansut: string[]
          updated_at: string
        }
        Insert: {
          actif?: boolean
          ansut_porteur?: boolean
          code: string
          created_at?: string
          id: string
          mots_cles?: string[]
          nom: string
          objectif?: string | null
          ordre?: number
          projets_ansut?: string[]
          updated_at?: string
        }
        Update: {
          actif?: boolean
          ansut_porteur?: boolean
          code?: string
          created_at?: string
          id?: string
          mots_cles?: string[]
          nom?: string
          objectif?: string | null
          ordre?: number
          projets_ansut?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      presence_digitale_metrics: {
        Row: {
          activite_linkedin: number | null
          coherence_message: number | null
          created_at: string | null
          date_mesure: string
          engagement_linkedin: number | null
          id: string
          interpretation: string | null
          nb_citations_directes: number | null
          nb_controverses: number | null
          nb_invitations_panels: number | null
          nb_mentions: number | null
          nb_references_croisees: number | null
          nb_sources_distinctes: number | null
          pct_themes_strategiques: number | null
          personnalite_id: string
          regularite_mentions: number | null
          score_autorite: number | null
          score_presence: number | null
          score_qualite: number | null
          score_spdi: number | null
          score_visibilite: number | null
          sentiment_moyen: number | null
        }
        Insert: {
          activite_linkedin?: number | null
          coherence_message?: number | null
          created_at?: string | null
          date_mesure?: string
          engagement_linkedin?: number | null
          id?: string
          interpretation?: string | null
          nb_citations_directes?: number | null
          nb_controverses?: number | null
          nb_invitations_panels?: number | null
          nb_mentions?: number | null
          nb_references_croisees?: number | null
          nb_sources_distinctes?: number | null
          pct_themes_strategiques?: number | null
          personnalite_id: string
          regularite_mentions?: number | null
          score_autorite?: number | null
          score_presence?: number | null
          score_qualite?: number | null
          score_spdi?: number | null
          score_visibilite?: number | null
          sentiment_moyen?: number | null
        }
        Update: {
          activite_linkedin?: number | null
          coherence_message?: number | null
          created_at?: string | null
          date_mesure?: string
          engagement_linkedin?: number | null
          id?: string
          interpretation?: string | null
          nb_citations_directes?: number | null
          nb_controverses?: number | null
          nb_invitations_panels?: number | null
          nb_mentions?: number | null
          nb_references_croisees?: number | null
          nb_sources_distinctes?: number | null
          pct_themes_strategiques?: number | null
          personnalite_id?: string
          regularite_mentions?: number | null
          score_autorite?: number | null
          score_presence?: number | null
          score_qualite?: number | null
          score_spdi?: number | null
          score_visibilite?: number | null
          sentiment_moyen?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "presence_digitale_metrics_personnalite_id_fkey"
            columns: ["personnalite_id"]
            isOneToOne: false
            referencedRelation: "personnalites"
            referencedColumns: ["id"]
          },
        ]
      }
      presence_digitale_recommandations: {
        Row: {
          actif: boolean | null
          canal: string | null
          created_at: string | null
          expire_at: string | null
          id: string
          message: string
          personnalite_id: string
          priorite: string | null
          thematique: string | null
          titre: string
          type: string
          vue: boolean | null
        }
        Insert: {
          actif?: boolean | null
          canal?: string | null
          created_at?: string | null
          expire_at?: string | null
          id?: string
          message: string
          personnalite_id: string
          priorite?: string | null
          thematique?: string | null
          titre: string
          type: string
          vue?: boolean | null
        }
        Update: {
          actif?: boolean | null
          canal?: string | null
          created_at?: string | null
          expire_at?: string | null
          id?: string
          message?: string
          personnalite_id?: string
          priorite?: string | null
          thematique?: string | null
          titre?: string
          type?: string
          vue?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "presence_digitale_recommandations_personnalite_id_fkey"
            columns: ["personnalite_id"]
            isOneToOne: false
            referencedRelation: "personnalites"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          department: string | null
          disabled: boolean
          full_name: string | null
          id: string
          last_active_at: string | null
          password_set_at: string | null
          phone: string | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          department?: string | null
          disabled?: boolean
          full_name?: string | null
          id: string
          last_active_at?: string | null
          password_set_at?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          department?: string | null
          disabled?: boolean
          full_name?: string | null
          id?: string
          last_active_at?: string | null
          password_set_at?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      publications_institutionnelles: {
        Row: {
          auteur: string | null
          comments_count: number | null
          contenu: string | null
          created_at: string | null
          date_publication: string | null
          est_officiel: boolean | null
          hashtags: string[] | null
          id: string
          likes_count: number | null
          media_urls: string[] | null
          plateforme: string
          publication_date_source: string
          publication_date_verified: boolean
          resume_commentaires: string | null
          sentiment_commentaires: number | null
          shares_count: number | null
          type_contenu: string
          updated_at: string | null
          url_original: string | null
          vip_compte_id: string | null
          vues_count: number | null
        }
        Insert: {
          auteur?: string | null
          comments_count?: number | null
          contenu?: string | null
          created_at?: string | null
          date_publication?: string | null
          est_officiel?: boolean | null
          hashtags?: string[] | null
          id?: string
          likes_count?: number | null
          media_urls?: string[] | null
          plateforme?: string
          publication_date_source?: string
          publication_date_verified?: boolean
          resume_commentaires?: string | null
          sentiment_commentaires?: number | null
          shares_count?: number | null
          type_contenu?: string
          updated_at?: string | null
          url_original?: string | null
          vip_compte_id?: string | null
          vues_count?: number | null
        }
        Update: {
          auteur?: string | null
          comments_count?: number | null
          contenu?: string | null
          created_at?: string | null
          date_publication?: string | null
          est_officiel?: boolean | null
          hashtags?: string[] | null
          id?: string
          likes_count?: number | null
          media_urls?: string[] | null
          plateforme?: string
          publication_date_source?: string
          publication_date_verified?: boolean
          resume_commentaires?: string | null
          sentiment_commentaires?: number | null
          shares_count?: number | null
          type_contenu?: string
          updated_at?: string | null
          url_original?: string | null
          vip_compte_id?: string | null
          vues_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "publications_institutionnelles_vip_compte_id_fkey"
            columns: ["vip_compte_id"]
            isOneToOne: false
            referencedRelation: "vip_comptes"
            referencedColumns: ["id"]
          },
        ]
      }
      radar_proximite: {
        Row: {
          created_at: string | null
          date_detection: string | null
          description: string | null
          id: string
          organisme: string | null
          pays: string
          projet_ansut_equivalent: string | null
          recommandation_com: string | null
          similitude_score: number | null
          source_url: string | null
          titre: string
          traite: boolean | null
        }
        Insert: {
          created_at?: string | null
          date_detection?: string | null
          description?: string | null
          id?: string
          organisme?: string | null
          pays: string
          projet_ansut_equivalent?: string | null
          recommandation_com?: string | null
          similitude_score?: number | null
          source_url?: string | null
          titre: string
          traite?: boolean | null
        }
        Update: {
          created_at?: string | null
          date_detection?: string | null
          description?: string | null
          id?: string
          organisme?: string | null
          pays?: string
          projet_ansut_equivalent?: string | null
          recommandation_com?: string | null
          similitude_score?: number | null
          source_url?: string | null
          titre?: string
          traite?: boolean | null
        }
        Relationships: []
      }
      ref_directions: {
        Row: {
          actif: boolean
          code: string
          last_sync_run_id: string | null
          libelle: string
          niveau: number | null
          ordre: number | null
          parent_code: string | null
          synced_at: string
          type: string | null
        }
        Insert: {
          actif?: boolean
          code: string
          last_sync_run_id?: string | null
          libelle: string
          niveau?: number | null
          ordre?: number | null
          parent_code?: string | null
          synced_at?: string
          type?: string | null
        }
        Update: {
          actif?: boolean
          code?: string
          last_sync_run_id?: string | null
          libelle?: string
          niveau?: number | null
          ordre?: number | null
          parent_code?: string | null
          synced_at?: string
          type?: string | null
        }
        Relationships: []
      }
      ref_sync_runs: {
        Row: {
          duration_ms: number | null
          error: string | null
          fetched_count: number | null
          finished_at: string | null
          http_status: number | null
          id: string
          referentiel: string
          source_url: string | null
          started_at: string
          success: boolean
          upserted_count: number | null
        }
        Insert: {
          duration_ms?: number | null
          error?: string | null
          fetched_count?: number | null
          finished_at?: string | null
          http_status?: number | null
          id?: string
          referentiel: string
          source_url?: string | null
          started_at?: string
          success?: boolean
          upserted_count?: number | null
        }
        Update: {
          duration_ms?: number | null
          error?: string | null
          fetched_count?: number | null
          finished_at?: string | null
          http_status?: number | null
          id?: string
          referentiel?: string
          source_url?: string | null
          started_at?: string
          success?: boolean
          upserted_count?: number | null
        }
        Relationships: []
      }
      role_permissions: {
        Row: {
          created_at: string | null
          enabled: boolean | null
          id: string
          permission_code: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          enabled?: boolean | null
          id?: string
          permission_code: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          enabled?: boolean | null
          id?: string
          permission_code?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "role_permissions_permission_code_fkey"
            columns: ["permission_code"]
            isOneToOne: false
            referencedRelation: "permissions_registry"
            referencedColumns: ["code"]
          },
        ]
      }
      signaux: {
        Row: {
          actif: boolean | null
          created_at: string
          date_detection: string | null
          description: string | null
          id: string
          niveau: string
          quadrant: string
          score_impact: number | null
          source_id: string | null
          source_type: string | null
          tendance: string | null
          titre: string
        }
        Insert: {
          actif?: boolean | null
          created_at?: string
          date_detection?: string | null
          description?: string | null
          id?: string
          niveau: string
          quadrant: string
          score_impact?: number | null
          source_id?: string | null
          source_type?: string | null
          tendance?: string | null
          titre: string
        }
        Update: {
          actif?: boolean | null
          created_at?: string
          date_detection?: string | null
          description?: string | null
          id?: string
          niveau?: string
          quadrant?: string
          score_impact?: number | null
          source_id?: string | null
          source_type?: string | null
          tendance?: string | null
          titre?: string
        }
        Relationships: []
      }
      sms_destinataires: {
        Row: {
          actif: boolean | null
          created_at: string | null
          id: string
          nom: string
          numero: string
          role_filtre: string | null
        }
        Insert: {
          actif?: boolean | null
          created_at?: string | null
          id?: string
          nom: string
          numero: string
          role_filtre?: string | null
        }
        Update: {
          actif?: boolean | null
          created_at?: string | null
          id?: string
          nom?: string
          numero?: string
          role_filtre?: string | null
        }
        Relationships: []
      }
      sms_logs: {
        Row: {
          alerte_id: string | null
          created_at: string | null
          destinataire: string
          erreur: string | null
          id: string
          message: string
          statut: string | null
        }
        Insert: {
          alerte_id?: string | null
          created_at?: string | null
          destinataire: string
          erreur?: string | null
          id?: string
          message: string
          statut?: string | null
        }
        Update: {
          alerte_id?: string | null
          created_at?: string | null
          destinataire?: string
          erreur?: string | null
          id?: string
          message?: string
          statut?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sms_logs_alerte_id_fkey"
            columns: ["alerte_id"]
            isOneToOne: false
            referencedRelation: "alertes"
            referencedColumns: ["id"]
          },
        ]
      }
      social_api_audit_log: {
        Row: {
          action: string
          connector: string
          created_at: string
          id: string
          ip_address: string | null
          notes: string | null
          performed_by: string | null
          performed_by_email: string | null
          secret_name: string
          value_preview: string | null
        }
        Insert: {
          action: string
          connector: string
          created_at?: string
          id?: string
          ip_address?: string | null
          notes?: string | null
          performed_by?: string | null
          performed_by_email?: string | null
          secret_name: string
          value_preview?: string | null
        }
        Update: {
          action?: string
          connector?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          notes?: string | null
          performed_by?: string | null
          performed_by_email?: string | null
          secret_name?: string
          value_preview?: string | null
        }
        Relationships: []
      }
      social_api_config: {
        Row: {
          config: Json | null
          created_at: string | null
          enabled: boolean | null
          id: string
          last_sync: string | null
          plateforme: string
          quota_limit: number | null
          quota_used: number | null
          updated_at: string | null
        }
        Insert: {
          config?: Json | null
          created_at?: string | null
          enabled?: boolean | null
          id?: string
          last_sync?: string | null
          plateforme: string
          quota_limit?: number | null
          quota_used?: number | null
          updated_at?: string | null
        }
        Update: {
          config?: Json | null
          created_at?: string | null
          enabled?: boolean | null
          id?: string
          last_sync?: string | null
          plateforme?: string
          quota_limit?: number | null
          quota_used?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      social_api_credentials: {
        Row: {
          connector: string
          created_at: string
          description: string | null
          id: string
          secret_name: string
          secret_value: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          connector: string
          created_at?: string
          description?: string | null
          id?: string
          secret_name: string
          secret_value: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          connector?: string
          created_at?: string
          description?: string | null
          id?: string
          secret_name?: string
          secret_value?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      social_connections: {
        Row: {
          access_token: string
          connected_at: string
          connected_by: string | null
          created_at: string
          display_name: string | null
          id: string
          last_error: string | null
          last_sync_at: string | null
          meta: Json
          org_identifier: string | null
          plateforme: string
          refresh_token: string | null
          scope: string | null
          statut: string
          token_expires_at: string | null
          updated_at: string
        }
        Insert: {
          access_token: string
          connected_at?: string
          connected_by?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          last_error?: string | null
          last_sync_at?: string | null
          meta?: Json
          org_identifier?: string | null
          plateforme: string
          refresh_token?: string | null
          scope?: string | null
          statut?: string
          token_expires_at?: string | null
          updated_at?: string
        }
        Update: {
          access_token?: string
          connected_at?: string
          connected_by?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          last_error?: string | null
          last_sync_at?: string | null
          meta?: Json
          org_identifier?: string | null
          plateforme?: string
          refresh_token?: string | null
          scope?: string | null
          statut?: string
          token_expires_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      social_insights: {
        Row: {
          alerte_generee: boolean | null
          auteur: string | null
          auteur_url: string | null
          comments_count: number | null
          contenu: string | null
          created_at: string
          date_publication: string | null
          engagement_score: number | null
          entites_detectees: string[] | null
          est_critique: boolean | null
          hashtags: string[] | null
          id: string
          is_manual_entry: boolean | null
          is_official_api: boolean | null
          likes_count: number | null
          plateforme: string
          platform_post_id: string | null
          sentiment: number | null
          shares_count: number | null
          source_id: string | null
          traite: boolean | null
          type_contenu: string
          url_original: string | null
          vip_compte_id: string | null
        }
        Insert: {
          alerte_generee?: boolean | null
          auteur?: string | null
          auteur_url?: string | null
          comments_count?: number | null
          contenu?: string | null
          created_at?: string
          date_publication?: string | null
          engagement_score?: number | null
          entites_detectees?: string[] | null
          est_critique?: boolean | null
          hashtags?: string[] | null
          id?: string
          is_manual_entry?: boolean | null
          is_official_api?: boolean | null
          likes_count?: number | null
          plateforme: string
          platform_post_id?: string | null
          sentiment?: number | null
          shares_count?: number | null
          source_id?: string | null
          traite?: boolean | null
          type_contenu?: string
          url_original?: string | null
          vip_compte_id?: string | null
        }
        Update: {
          alerte_generee?: boolean | null
          auteur?: string | null
          auteur_url?: string | null
          comments_count?: number | null
          contenu?: string | null
          created_at?: string
          date_publication?: string | null
          engagement_score?: number | null
          entites_detectees?: string[] | null
          est_critique?: boolean | null
          hashtags?: string[] | null
          id?: string
          is_manual_entry?: boolean | null
          is_official_api?: boolean | null
          likes_count?: number | null
          plateforme?: string
          platform_post_id?: string | null
          sentiment?: number | null
          shares_count?: number | null
          source_id?: string | null
          traite?: boolean | null
          type_contenu?: string
          url_original?: string | null
          vip_compte_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "social_insights_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "sources_media"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "social_insights_vip_compte_id_fkey"
            columns: ["vip_compte_id"]
            isOneToOne: false
            referencedRelation: "vip_comptes"
            referencedColumns: ["id"]
          },
        ]
      }
      sources_media: {
        Row: {
          actif: boolean | null
          created_at: string
          derniere_collecte: string | null
          frequence_scan: string | null
          id: string
          nom: string
          platform_config: Json | null
          platform_id: string | null
          type: string
          url: string | null
        }
        Insert: {
          actif?: boolean | null
          created_at?: string
          derniere_collecte?: string | null
          frequence_scan?: string | null
          id?: string
          nom: string
          platform_config?: Json | null
          platform_id?: string | null
          type: string
          url?: string | null
        }
        Update: {
          actif?: boolean | null
          created_at?: string
          derniere_collecte?: string | null
          frequence_scan?: string | null
          id?: string
          nom?: string
          platform_config?: Json | null
          platform_id?: string | null
          type?: string
          url?: string | null
        }
        Relationships: []
      }
      strategic_entities: {
        Row: {
          code: string | null
          created_at: string
          derniere_validation: string | null
          description: string | null
          direction_responsable: string | null
          id: string
          libelle: string
          note_maturite: string | null
          ordre: number
          periode_debut: string | null
          periode_fin: string | null
          statut: string
          type: string
          updated_at: string
          validated_at: string | null
          validated_by: string | null
          validation: string
        }
        Insert: {
          code?: string | null
          created_at?: string
          derniere_validation?: string | null
          description?: string | null
          direction_responsable?: string | null
          id?: string
          libelle: string
          note_maturite?: string | null
          ordre?: number
          periode_debut?: string | null
          periode_fin?: string | null
          statut?: string
          type: string
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
          validation?: string
        }
        Update: {
          code?: string | null
          created_at?: string
          derniere_validation?: string | null
          description?: string | null
          direction_responsable?: string | null
          id?: string
          libelle?: string
          note_maturite?: string | null
          ordre?: number
          periode_debut?: string | null
          periode_fin?: string | null
          statut?: string
          type?: string
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
          validation?: string
        }
        Relationships: []
      }
      strategic_indicators: {
        Row: {
          created_at: string
          echeance: string | null
          entity_id: string | null
          id: string
          libelle: string
          note: string | null
          unite: string | null
          updated_at: string
          valeur_actuelle: string | null
          valeur_cible: string | null
          validation: string
        }
        Insert: {
          created_at?: string
          echeance?: string | null
          entity_id?: string | null
          id?: string
          libelle: string
          note?: string | null
          unite?: string | null
          updated_at?: string
          valeur_actuelle?: string | null
          valeur_cible?: string | null
          validation?: string
        }
        Update: {
          created_at?: string
          echeance?: string | null
          entity_id?: string | null
          id?: string
          libelle?: string
          note?: string | null
          unite?: string | null
          updated_at?: string
          valeur_actuelle?: string | null
          valeur_cible?: string | null
          validation?: string
        }
        Relationships: [
          {
            foreignKeyName: "strategic_indicators_entity_id_fkey"
            columns: ["entity_id"]
            isOneToOne: false
            referencedRelation: "strategic_entities"
            referencedColumns: ["id"]
          },
        ]
      }
      strategic_relations: {
        Row: {
          created_at: string
          enfant_id: string
          id: string
          parent_id: string
          type_relation: string
          validation: string
        }
        Insert: {
          created_at?: string
          enfant_id: string
          id?: string
          parent_id: string
          type_relation?: string
          validation?: string
        }
        Update: {
          created_at?: string
          enfant_id?: string
          id?: string
          parent_id?: string
          type_relation?: string
          validation?: string
        }
        Relationships: [
          {
            foreignKeyName: "strategic_relations_enfant_id_fkey"
            columns: ["enfant_id"]
            isOneToOne: false
            referencedRelation: "strategic_entities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "strategic_relations_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "strategic_entities"
            referencedColumns: ["id"]
          },
        ]
      }
      territoires_expression: {
        Row: {
          actif: boolean | null
          concepts: string[] | null
          created_at: string | null
          description: string | null
          hashtags: string[] | null
          id: string
          mots_cles_associes: string[] | null
          nom: string
          pays_cibles: string[] | null
          priorite: number | null
          updated_at: string | null
        }
        Insert: {
          actif?: boolean | null
          concepts?: string[] | null
          created_at?: string | null
          description?: string | null
          hashtags?: string[] | null
          id?: string
          mots_cles_associes?: string[] | null
          nom: string
          pays_cibles?: string[] | null
          priorite?: number | null
          updated_at?: string | null
        }
        Update: {
          actif?: boolean | null
          concepts?: string[] | null
          created_at?: string | null
          description?: string | null
          hashtags?: string[] | null
          id?: string
          mots_cles_associes?: string[] | null
          nom?: string
          pays_cibles?: string[] | null
          priorite?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      titrologie_keywords: {
        Row: {
          actif: boolean
          categorie: string
          created_at: string
          id: string
          mot_cle: string
          notes: string | null
          poids: number
          updated_at: string
        }
        Insert: {
          actif?: boolean
          categorie?: string
          created_at?: string
          id?: string
          mot_cle: string
          notes?: string | null
          poids?: number
          updated_at?: string
        }
        Update: {
          actif?: boolean
          categorie?: string
          created_at?: string
          id?: string
          mot_cle?: string
          notes?: string | null
          poids?: number
          updated_at?: string
        }
        Relationships: []
      }
      titrologie_runs: {
        Row: {
          duration_ms: number | null
          error: string | null
          finished_at: string | null
          id: string
          metadata: Json | null
          run_date: string
          started_at: string
          status: string
          unes_analyzed: number
          unes_collected: number
        }
        Insert: {
          duration_ms?: number | null
          error?: string | null
          finished_at?: string | null
          id?: string
          metadata?: Json | null
          run_date?: string
          started_at?: string
          status?: string
          unes_analyzed?: number
          unes_collected?: number
        }
        Update: {
          duration_ms?: number | null
          error?: string | null
          finished_at?: string | null
          id?: string
          metadata?: Json | null
          run_date?: string
          started_at?: string
          status?: string
          unes_analyzed?: number
          unes_collected?: number
        }
        Relationships: []
      }
      titrologie_sources: {
        Row: {
          actif: boolean
          created_at: string
          id: string
          nom: string
          notes: string | null
          priorite: number
          type: string
          updated_at: string
          url: string
        }
        Insert: {
          actif?: boolean
          created_at?: string
          id?: string
          nom: string
          notes?: string | null
          priorite?: number
          type?: string
          updated_at?: string
          url: string
        }
        Update: {
          actif?: boolean
          created_at?: string
          id?: string
          nom?: string
          notes?: string | null
          priorite?: number
          type?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      titrologie_unes: {
        Row: {
          analyse_ia: Json | null
          angles: Json | null
          collected_at: string
          created_at: string
          date_parution: string
          id: string
          image_url: string | null
          journal: string
          lien_ansut: string | null
          raw_ocr: string | null
          risque_ansut: string
          source_url: string | null
          sujet: string | null
          themes: string[] | null
          titre_une: string
          ton: string | null
        }
        Insert: {
          analyse_ia?: Json | null
          angles?: Json | null
          collected_at?: string
          created_at?: string
          date_parution?: string
          id?: string
          image_url?: string | null
          journal: string
          lien_ansut?: string | null
          raw_ocr?: string | null
          risque_ansut?: string
          source_url?: string | null
          sujet?: string | null
          themes?: string[] | null
          titre_une: string
          ton?: string | null
        }
        Update: {
          analyse_ia?: Json | null
          angles?: Json | null
          collected_at?: string
          created_at?: string
          date_parution?: string
          id?: string
          image_url?: string | null
          journal?: string
          lien_ansut?: string | null
          raw_ocr?: string | null
          risque_ansut?: string
          source_url?: string | null
          sujet?: string | null
          themes?: string[] | null
          titre_une?: string
          ton?: string | null
        }
        Relationships: []
      }
      user_interactions: {
        Row: {
          action: string
          created_at: string | null
          duration_seconds: number | null
          id: string
          metadata: Json | null
          resource_id: string | null
          resource_type: string
          user_id: string
        }
        Insert: {
          action?: string
          created_at?: string | null
          duration_seconds?: number | null
          id?: string
          metadata?: Json | null
          resource_id?: string | null
          resource_type?: string
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string | null
          duration_seconds?: number | null
          id?: string
          metadata?: Json | null
          resource_id?: string | null
          resource_type?: string
          user_id?: string
        }
        Relationships: []
      }
      user_preferences_ia: {
        Row: {
          categories_preferees: string[] | null
          created_at: string | null
          derniere_analyse: string | null
          id: string
          pays_interet: string[] | null
          portrait_ia: string | null
          quadrants_preferes: string[] | null
          score_profil: Json | null
          sujets_favoris: string[] | null
          sujets_ignores: string[] | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          categories_preferees?: string[] | null
          created_at?: string | null
          derniere_analyse?: string | null
          id?: string
          pays_interet?: string[] | null
          portrait_ia?: string | null
          quadrants_preferes?: string[] | null
          score_profil?: Json | null
          sujets_favoris?: string[] | null
          sujets_ignores?: string[] | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          categories_preferees?: string[] | null
          created_at?: string | null
          derniere_analyse?: string | null
          id?: string
          pays_interet?: string[] | null
          portrait_ia?: string | null
          quadrants_preferes?: string[] | null
          score_profil?: Json | null
          sujets_favoris?: string[] | null
          sujets_ignores?: string[] | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vip_alertes: {
        Row: {
          analyse_conformite: Json | null
          contenu: string | null
          created_at: string | null
          date_publication: string | null
          id: string
          niveau_risque: string | null
          plateforme: string
          traitee: boolean | null
          url_post: string | null
          vip_compte_id: string
        }
        Insert: {
          analyse_conformite?: Json | null
          contenu?: string | null
          created_at?: string | null
          date_publication?: string | null
          id?: string
          niveau_risque?: string | null
          plateforme: string
          traitee?: boolean | null
          url_post?: string | null
          vip_compte_id: string
        }
        Update: {
          analyse_conformite?: Json | null
          contenu?: string | null
          created_at?: string | null
          date_publication?: string | null
          id?: string
          niveau_risque?: string | null
          plateforme?: string
          traitee?: boolean | null
          url_post?: string | null
          vip_compte_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vip_alertes_vip_compte_id_fkey"
            columns: ["vip_compte_id"]
            isOneToOne: false
            referencedRelation: "vip_comptes"
            referencedColumns: ["id"]
          },
        ]
      }
      vip_comptes: {
        Row: {
          actif: boolean | null
          created_at: string | null
          derniere_verification: string | null
          fonction: string | null
          id: string
          identifiant: string
          nom: string
          personnalite_id: string | null
          plateforme: string
          updated_at: string | null
          url_profil: string | null
        }
        Insert: {
          actif?: boolean | null
          created_at?: string | null
          derniere_verification?: string | null
          fonction?: string | null
          id?: string
          identifiant: string
          nom: string
          personnalite_id?: string | null
          plateforme?: string
          updated_at?: string | null
          url_profil?: string | null
        }
        Update: {
          actif?: boolean | null
          created_at?: string | null
          derniere_verification?: string | null
          fonction?: string | null
          id?: string
          identifiant?: string
          nom?: string
          personnalite_id?: string | null
          plateforme?: string
          updated_at?: string | null
          url_profil?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vip_comptes_personnalite_id_fkey"
            columns: ["personnalite_id"]
            isOneToOne: false
            referencedRelation: "personnalites"
            referencedColumns: ["id"]
          },
        ]
      }
      weekly_digest_config: {
        Row: {
          actif: boolean
          created_at: string
          derniere_execution: string | null
          heure_envoi: string
          id: string
          include_sentiment_chart: boolean
          include_top_sources: boolean
          jour_envoi: number
          nb_top_stories: number
          recipients: string[]
          sentiment_alert_threshold: number
          updated_at: string
        }
        Insert: {
          actif?: boolean
          created_at?: string
          derniere_execution?: string | null
          heure_envoi?: string
          id?: string
          include_sentiment_chart?: boolean
          include_top_sources?: boolean
          jour_envoi?: number
          nb_top_stories?: number
          recipients?: string[]
          sentiment_alert_threshold?: number
          updated_at?: string
        }
        Update: {
          actif?: boolean
          created_at?: string
          derniere_execution?: string | null
          heure_envoi?: string
          id?: string
          include_sentiment_chart?: boolean
          include_top_sources?: boolean
          jour_envoi?: number
          nb_top_stories?: number
          recipients?: string[]
          sentiment_alert_threshold?: number
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_cron_history: {
        Args: { limit_count?: number }
        Returns: {
          end_time: string
          job_name: string
          jobid: number
          return_message: string
          runid: number
          start_time: string
          status: string
        }[]
      }
      get_cron_jobs: {
        Args: never
        Returns: {
          active: boolean
          command: string
          jobid: number
          jobname: string
          schedule: string
        }[]
      }
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      has_permission: {
        Args: { _permission: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_cron_manager: { Args: never; Returns: boolean }
      toggle_cron_job: { Args: { job_id: number }; Returns: undefined }
      update_cron_schedule: {
        Args: { job_id: number; new_schedule: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "user" | "council_user" | "guest"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user", "council_user", "guest"],
    },
  },
} as const
