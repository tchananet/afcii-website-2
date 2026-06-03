import { Resend } from 'resend';

const resendApiKey = process.env.RESEND_API_KEY!;
const resend = new Resend(resendApiKey);

const EMAIL_FROM = process.env.EMAIL_FROM || 'onboarding@resend.dev';
const EMAIL_ADMIN = process.env.EMAIL_ADMIN || 'admin@afcii.org';

export async function sendAdhesionConfirmation(candidateEmail: string, candidateName: string) {
  try {
    await resend.emails.send({
      from: `AFCII <${EMAIL_FROM}>`,
      to: candidateEmail,
      subject: 'Confirmation de votre demande d\'adhésion - AFCII',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #2DB84B; padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0;">AFCII</h1>
          </div>
          <div style="padding: 30px; background-color: #f9f9f9;">
            <h2 style="color: #1F2937;">Bonjour ${candidateName},</h2>
            <p style="color: #374151; line-height: 1.6;">
              Nous vous remercions pour votre demande d'adhésion à l'Association pour la Formation, 
              la Culture, l'Innovation et l'Incubation (AFCII).
            </p>
            <p style="color: #374151; line-height: 1.6;">
              Votre candidature a bien été reçue et sera examinée par notre équipe. 
              Nous vous contacterons dans les plus brefs délais pour vous tenir informé de la suite.
            </p>
            <div style="background-color: #2DB84B; color: white; padding: 15px; border-radius: 8px; text-align: center; margin: 20px 0;">
              <p style="margin: 0; font-size: 14px;">Statut actuel : <strong>En attente de validation</strong></p>
            </div>
            <p style="color: #374151; line-height: 1.6;">
              Cordialement,<br/>
              <strong>L'équipe AFCII</strong>
            </p>
          </div>
          <div style="background-color: #1F2937; padding: 15px; text-align: center;">
            <p style="color: #9CA3AF; font-size: 12px; margin: 0;">
              AFCII - Association pour la Formation, la Culture, l'Innovation et l'Incubation<br/>
              Yaoundé, Cameroun
            </p>
          </div>
        </div>
      `,
    });
    console.log(`✅ Email de confirmation envoyé à ${candidateEmail}`);
  } catch (error) {
    console.error('❌ Erreur envoi email confirmation:', error);
  }
}

export async function sendAdhesionNotification(candidateName: string, pole: string, email: string) {
  try {
    await resend.emails.send({
      from: `AFCII <${EMAIL_FROM}>`,
      to: EMAIL_ADMIN,
      subject: `Nouvelle demande d'adhésion - ${candidateName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #F97316; padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0;">Nouvelle adhésion</h1>
          </div>
          <div style="padding: 30px; background-color: #f9f9f9;">
            <h2 style="color: #1F2937;">Nouvelle demande d'adhésion</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; font-weight: bold; color: #374151;">Nom</td>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; color: #374151;">${candidateName}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; font-weight: bold; color: #374151;">Email</td>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; color: #374151;">${email}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; font-weight: bold; color: #374151;">Pôle souhaité</td>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; color: #374151;">${pole}</td>
              </tr>
            </table>
            <p style="color: #374151; margin-top: 20px;">
              Connectez-vous au dashboard admin pour traiter cette demande.
            </p>
          </div>
        </div>
      `,
    });
    console.log(`✅ Notification envoyée à l'admin pour ${candidateName}`);
  } catch (error) {
    console.error('❌ Erreur envoi notification admin:', error);
  }
}

export async function sendContactNotification(name: string, email: string, subject: string, message: string) {
  try {
    await resend.emails.send({
      from: `AFCII Contact <${EMAIL_FROM}>`,
      to: EMAIL_ADMIN,
      subject: `[Contact] ${subject} - ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #F97316; padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0;">Nouveau message de contact</h1>
          </div>
          <div style="padding: 30px; background-color: #f9f9f9;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Nom</td>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Email</td>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${email}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Sujet</td>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${subject}</td>
              </tr>
            </table>
            <div style="margin-top: 20px; padding: 15px; background-color: white; border-radius: 8px; border: 1px solid #e5e7eb;">
              <p style="color: #374151; white-space: pre-wrap;">${message}</p>
            </div>
          </div>
        </div>
      `,
    });
    console.log(`✅ Notification contact envoyée pour ${name}`);
  } catch (error) {
    console.error('❌ Erreur envoi notification contact:', error);
  }
}