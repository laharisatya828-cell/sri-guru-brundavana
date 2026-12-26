import { pair as p } from '@/lib/business'
import { ui } from './ui'
export const legal = {
  privacy: [
    [
      p('Enquiries and WhatsApp', 'Mee Enquiry & WhatsApp'),
      p(
        'Your enquiry is prepared in this browser. Continuing opens an external WhatsApp URL containing the details you enter, which may remain in browser history. WhatsApp processes the link under its own privacy terms. Send the message there to share it with Sri Guru Brundavana Jyothishyapitam for appointment coordination. Avoid sensitive information.',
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
        'Confirm charges, directions and any changes directly. Enquiries do not take payment or reserve a slot. Only share information you have permission to use.',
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
