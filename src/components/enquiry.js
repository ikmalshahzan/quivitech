function publicUrl(value) {
 try {
  const url = new URL(value);
  return url.protocol === 'https:' ? url.href : undefined;
 } catch {
  return undefined;
 }
}

export const enquiryEndpoint = publicUrl(import.meta.env.VITE_ENQUIRY_ENDPOINT);
export const socialLinks = [
 ['Facebook', publicUrl(import.meta.env.VITE_FACEBOOK_URL)],
 ['Instagram', publicUrl(import.meta.env.VITE_INSTAGRAM_URL)],
 ['LinkedIn', publicUrl(import.meta.env.VITE_LINKEDIN_URL)],
 ['YouTube', publicUrl(import.meta.env.VITE_YOUTUBE_URL)],
].filter(([, url]) => url);

const number = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/[+\s()-]/g, '');
export const whatsappUrl = /^[1-9]\d{7,14}$/.test(number || '') ? 'https://wa.me/' + number : undefined;

export function enquiryLink(service) {
 return '/contact' + (service ? '?service=' + encodeURIComponent(service) : '') + '#quote-request';
}

export function bindEnquiryForm(form, search, signal) {
 const service = form.elements.namedItem('service');
 const budget = form.querySelector('.contact-budget');
 const budgetInput = form.elements.namedItem('budget');
 const message = form.elements.namedItem('message');
 const submit = form.querySelector('button[type="submit"]');
 const label = submit.querySelector('.enquiry-button-label');
 const status = form.querySelector('.enquiry-status');
 const query = new URLSearchParams(search);
 const requestedService = query.get('service');
 const requestedTopic = query.get('topic');

 const syncBudget = () => {
  const isBuild = service.value === 'custom-pc';
  budget.hidden = !isBuild;
  budgetInput.disabled = !isBuild;
 };

 if (Array.from(service.options).some(option => option.value === requestedService)) service.value = requestedService;
 if (requestedTopic && !message.value) message.value = requestedTopic.slice(0, 160) + '\n';
 service.addEventListener('change', syncBudget, {signal});
 syncBudget();

 const showStatus = (state, text) => {
  status.dataset.state = state;
  status.textContent = text;
 };

 submit.disabled = !enquiryEndpoint;
 if (!enquiryEndpoint) {
  showStatus('unavailable', whatsappUrl ? 'Online enquiries are currently unavailable. You can reach us on WhatsApp.' : 'Online enquiries are currently unavailable.');
 }

 form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!enquiryEndpoint || submit.disabled) return;

  const payload = Object.fromEntries(new FormData(form));
  submit.disabled = true;
  form.setAttribute('aria-busy', 'true');
  label.textContent = 'Sending…';
  showStatus('sending', 'Sending your enquiry…');

  try {
   const response = await fetch(enquiryEndpoint, {
    method: 'POST',
    headers: {'Content-Type': 'application/json', Accept: 'application/json'},
    body: JSON.stringify(payload),
    signal,
   });
   if (!response.ok) throw new Error('Enquiry delivery failed.');
   if (signal.aborted) return;
   form.reset();
   syncBudget();
   showStatus('success', 'Enquiry sent. Thank you for getting in touch.');
  } catch {
   if (!signal.aborted) showStatus('error', 'Your enquiry couldn’t be sent. Your details are still here. Please try again.');
  } finally {
   if (!signal.aborted) {
    submit.disabled = false;
    form.removeAttribute('aria-busy');
    label.textContent = 'Send enquiry';
   }
  }
 }, {signal});
}
