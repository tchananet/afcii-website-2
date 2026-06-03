import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { sendAdhesionConfirmation, sendAdhesionNotification } from '@/lib/email';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nom, date_naissance, email, telephone, ville, niveau_etudes, domaine_expertise, pole_id, motivation } = body;

    // Validation
    if (!nom || !email || !telephone || !pole_id || !motivation) {
      return NextResponse.json(
        { error: 'Champs obligatoires manquants' },
        { status: 400 }
      );
    }

    // Save to Supabase
    const { data, error } = await supabase
      .from('membres')
      .insert([
        {
          nom,
          email,
          telephone,
          ville: ville || null,
          date_naissance: date_naissance || null,
          niveau_etudes: niveau_etudes || null,
          domaine_expertise: domaine_expertise || null,
          pole_id,
          motivation,
          statut: 'en_attente',
        },
      ])
      .select();

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { error: 'Erreur lors de l\'enregistrement' },
        { status: 500 }
      );
    }

    // Send emails in background (don't block response)
    const poleName = body.pole_nom || 'Non spécifié';
    sendAdhesionConfirmation(email, nom);
    sendAdhesionNotification(nom, poleName, email);

    return NextResponse.json(
      { success: true, data: data?.[0] || null },
      { status: 201 }
    );
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}