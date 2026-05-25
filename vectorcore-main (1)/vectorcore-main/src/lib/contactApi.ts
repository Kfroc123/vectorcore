export type ContactPayload = {
  name: string;
  email: string;
  projectType: string;
  budget?: string;
  message: string;
};

const configuredApiUrl = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/$/, '');
const CONTACT_ENDPOINT = configuredApiUrl
  ? `${configuredApiUrl}/api/contact`
  : '/api/contact';

export async function sendContactMessage(payload: ContactPayload) {
  const response = await fetch(CONTACT_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      service: payload.projectType,
      budget: payload.budget,
      subject: 'New Vector Core website enquiry',
      message: payload.message,
      sourceUrl: window.location.href
    })
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    const validationMessage =
      error?.errors &&
      Object.values(error.errors).flat().filter(Boolean).join(' ');

    throw new Error(
      validationMessage ||
        error?.detail ||
        error?.title ||
        'Could not send your message right now. Please try again.'
    );
  }

  return response.json() as Promise<{ message: string }>;
}
