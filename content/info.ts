import { pair as p } from '@/lib/business'
import { ui } from './ui'
export const legal = {
  privacy: [
    [
      p('Enquiries and WhatsApp', 'Mee Enquiry & WhatsApp'),
      p(
        'Your browser creates a WhatsApp link with the details you enter. The link may remain in your browser history. WhatsApp processes it under its own privacy terms. Sri Guru Brundavana Jyothishyapitam receives your enquiry when you send the message in WhatsApp. Please leave out sensitive information.',
        'Mee vivaraalatho ee browser lone message ready avuthundi. WhatsApp link lo aa vivaraalu untaayi. Aa link mee browser history lo undavachu. WhatsApp privacy rules varthisthaayi. Meeru send chesthene appointment kosam Sri Guru Brundavana Jyothishyapitam ki message velthundi. Sensitive details pampakandi.',
      ),
    ],
    [
      p('Birth data and preferences', 'Mee Birth Details'),
      p(
        'The site has no enquiry database and does not save birth details. Hosting providers may keep standard request logs, including IP addresses, for security.',
        'Ee site lo enquiry database ledu. Mee birth details save cheyamu. Hosting provider bhadratha kosam IP address laanti request details log cheyavachu.',
      ),
    ],
    [
      p('Embedded map', 'Google Maps'),
      p(
        'When the footer map loads, your browser connects to Google Maps. Google receives your IP address and browser information and may use cookies under its privacy policy.',
        'Page kinda map load ayinappudu mee browser Google Maps ki connect avuthundi. Google ki mee IP address, browser vivaraalu anduthaayi. Vaalla privacy policy prakaaram cookies vaadavachu.',
      ),
    ],
    [
      p('Your choices', 'Mee Empikalu'),
      p(
        'Maps, phone and sharing links open separate services. Contact us by phone or WhatsApp with questions about a message you sent or to request correction or deletion.',
        'Maps, phone, share links vere services open chesthaayi. Pampina message gurinchi adagadaaniki, maarchadaaniki leda delete cheyamani koradaaniki phone leda WhatsApp lo sampradinchandi.',
      ),
    ],
  ],
  terms: [
    [p('Appointments', 'Appointments'), ui.confirm],
    [
      p('Before visiting', 'Vache Mundu'),
      p(
        'Check the fee and directions with us before your visit. Sending an enquiry does not reserve a time or take a payment. Only share information you have permission to use.',
        'Fee, daari, maarpulu nerugaa confirm chesukondi. Enquiry pampithe payment jaragadu, slot reserve kaadu. Meeku anumathi unna vivaraalu maatrame panchukondi.',
      ),
    ],
    [
      p('Using the website', 'Website Ela Vaadaali'),
      p(
        'Use this information for personal reflection. Check important calculations independently. You are responsible for your choices. External services have their own terms.',
        'Ee samachaaram mee avagaahana kosam. Mukhyamaina lekkalu vidigaa sari choosukondi. Nirnayaalu mee baadhyatha. Bayata services ki vaari sontha rules untaayi.',
      ),
    ],
  ],
}
