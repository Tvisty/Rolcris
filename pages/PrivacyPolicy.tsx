import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Shield, Settings } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  const { seasonalTheme } = useTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const openCookieSettings = () => {
    window.dispatchEvent(new CustomEvent('open-cookie-settings'));
  };

  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50 dark:bg-[#050505]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 relative">
          <div className={`inline-flex items-center justify-center p-4 rounded-xl mb-6 ${seasonalTheme === 'valentine' ? 'bg-pink-500/10 text-pink-500' : 'bg-gold-500/10 text-gold-500'}`}>
            <Shield size={32} />
          </div>
          <h1 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-4">
            Politică de Confidențialitate
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            <strong className="text-gray-900 dark:text-gray-300">Ultima actualizare:</strong> 20 decembrie 2026
          </p>
        </div>

        <div className="bg-white dark:bg-[#0a0a0a] rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100 dark:border-white/5 space-y-10 text-sm md:text-base leading-relaxed text-gray-600 dark:text-gray-400">
          
          {/* 1. Operator și date de contact */}
          <section className="border-b border-gray-100 dark:border-white/5 pb-8">
            <h2 className="text-2xl font-display font-semibold text-gray-900 dark:text-white mb-4">
              1. Operatorul de date și datele de contact
            </h2>
            <p className="mb-4">
              Site-ul <strong className="text-gray-900 dark:text-white">www.autoparcrolcris.ro</strong> este operat de societatea <strong className="text-gray-900 dark:text-white">ROL CRIS AUTO SRL</strong>, în calitate de operator de date cu caracter personal, conform Regulamentului (UE) 2016/679 (GDPR).
            </p>
            <div className="bg-gray-50 dark:bg-white/5 p-5 rounded-xl border border-gray-100 dark:border-white/10">
              <ul className="space-y-2">
                <li><strong className="text-gray-900 dark:text-gray-200">Denumire:</strong> ROL CRIS AUTO SRL</li>
                <li><strong className="text-gray-900 dark:text-gray-200">Cod Unic de Înregistrare (CUI):</strong> RO17623860</li>
                <li><strong className="text-gray-900 dark:text-gray-200">Registrul Comerțului:</strong> J30/667/2005 (EUID: ROONRC.J2005000667303)</li>
                <li><strong className="text-gray-900 dark:text-gray-200">Sediu social:</strong> Bulevardul Lucian Blaga 347A, 440108 Satu Mare, Jud. Satu Mare, România</li>
                <li><strong className="text-gray-900 dark:text-gray-200">Puncte de lucru:</strong> Satu Mare, Baia Mare, Seini, Tășnad și Marghita</li>
                <li><strong className="text-gray-900 dark:text-gray-200">E-mail:</strong>{' '}
                  <a href="mailto:autoparcrolcris@gmail.com" className="text-gold-500 hover:underline font-semibold">
                    autoparcrolcris@gmail.com
                  </a>
                </li>
                <li><strong className="text-gray-900 dark:text-gray-200">Telefon:</strong>{' '}
                  <a href="tel:0740513713" className="text-gold-500 hover:underline font-semibold">
                    0740 513 713
                  </a>
                </li>
              </ul>
            </div>
            <p className="mt-4">
              <strong className="text-gray-900 dark:text-gray-200">Responsabil cu Protecția Datelor (DPO):</strong> Conform art. 37 din GDPR, ROL CRIS AUTO SRL nu are obligația legală de a desemna un Responsabil cu Protecția Datelor (DPO). Pentru orice întrebări, cereri sau sesizări privind protecția datelor cu caracter personal, ne puteți contacta direct la adresa de e-mail{' '}
              <a href="mailto:autoparcrolcris@gmail.com" className="text-gold-500 hover:underline font-semibold">
                autoparcrolcris@gmail.com
              </a>.
            </p>
          </section>

          {/* 2. Ce date colectăm */}
          <section className="border-b border-gray-100 dark:border-white/5 pb-8">
            <h2 className="text-2xl font-display font-semibold text-gray-900 dark:text-white mb-4">
              2. Ce date cu caracter personal colectăm?
            </h2>
            <p className="mb-4">Colectăm exclusiv datele necesare interacțiunii dumneavoastră cu parcul nostru auto:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-gray-900 dark:text-gray-200">Date de identificare și contact:</strong> Nume, prenume, număr de telefon, adresă de e-mail și mesajul transmis atunci când completați formularul de contact, solicitați o programare/vizionare, o ofertă de finanțare, o evaluare buy-back sau participați la licitații.</li>
              <li><strong className="text-gray-900 dark:text-gray-200">Date contractuale și de facturare:</strong> Datele din actul de identitate și informațiile necesare întocmirii contractului de vânzare-cumpărare, facturii, garanției și actelor de înmatriculare (doar în cazul achiziției unui vehicul).</li>
              <li><strong className="text-gray-900 dark:text-gray-200">Date tehnice și de navigare:</strong> Adresa IP, tipul browserului, dispozitivul utilizat, paginile vizitate și opțiunile privind modulele cookie.</li>
            </ul>
          </section>

          {/* 3. Scopurile prelucrării */}
          <section className="border-b border-gray-100 dark:border-white/5 pb-8">
            <h2 className="text-2xl font-display font-semibold text-gray-900 dark:text-white mb-4">
              3. Scopurile prelucrării datelor
            </h2>
            <p className="mb-4">Prelucrăm datele dumneavoastră cu caracter personal în următoarele scopuri determinate și legitime:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Răspunsul la solicitările de ofertă, întrebări privind stocul auto și moto, programări de vizionare sau test drive.</li>
              <li>Încheierea și executarea contractelor de vânzare-cumpărare, emiterea facturilor, acordarea garanției și întocmirea actelor auto.</li>
              <li>Intermedierea ofertelor de finanțare (credit auto / leasing), exclusiv la solicitarea dumneavoastră.</li>
              <li>Asigurarea funcționării corecte, a afișării grafice și a securității site-ului www.autoparcrolcris.ro.</li>
              <li>Analiza anonimizată a traficului web și îmbunătățirea experienței utilizatorilor (doar cu consimțământul dumneavoastră prealabil).</li>
              <li>Îndeplinirea obligațiilor legale, fiscale și contabile aplicabile operatorului.</li>
            </ul>
          </section>

          {/* 4. Temeiul legal */}
          <section className="border-b border-gray-100 dark:border-white/5 pb-8">
            <h2 className="text-2xl font-display font-semibold text-gray-900 dark:text-white mb-4">
              4. Temeiul legal al prelucrării
            </h2>
            <p className="mb-4">Prelucrarea datelor se bazează pe temeiurile prevăzute la art. 6 alin. (1) din Regulamentul (UE) 2016/679 (GDPR):</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-gray-900 dark:text-gray-200">Consimțământul (art. 6 alin. 1 lit. a GDPR):</strong> Pentru plasarea cookie-urilor opționale de statistică/analiză (Google Analytics) și marketing, precum și pentru comunicări comerciale solicitate de dumneavoastră.</li>
              <li><strong className="text-gray-900 dark:text-gray-200">Executarea unui contract sau demersuri precontractuale (art. 6 alin. 1 lit. b GDPR):</strong> Pentru a răspunde cererilor de ofertă, programărilor de vizionare, evaluărilor buy-back și pentru încheierea contractului de vânzare-cumpărare.</li>
              <li><strong className="text-gray-900 dark:text-gray-200">Îndeplinirea unei obligații legale (art. 6 alin. 1 lit. c GDPR):</strong> Pentru emiterea și arhivarea documentelor fiscale, contabile și raportările către autorități.</li>
              <li><strong className="text-gray-900 dark:text-gray-200">Interesul legitim (art. 6 alin. 1 lit. f GDPR):</strong> Pentru asigurarea securității informatice a site-ului, prevenirea fraudelor și apărarea drepturilor în instanță.</li>
            </ul>
          </section>

          {/* 5. Destinatarii datelor și servicii terțe */}
          <section className="border-b border-gray-100 dark:border-white/5 pb-8">
            <h2 className="text-2xl font-display font-semibold text-gray-900 dark:text-white mb-4">
              5. Destinatarii datelor și servicii terțe utilizate pe site
            </h2>
            <p className="mb-4">Datele dumneavoastră nu sunt vândute către terți. Acestea pot fi accesate sau transmise strict către:</p>
            <ul className="list-disc pl-6 space-y-2 mb-6">
              <li><strong className="text-gray-900 dark:text-gray-200">Personalul autorizat al ROL CRIS AUTO SRL</strong> (consultanți vânzări, administrare).</li>
              <li><strong className="text-gray-900 dark:text-gray-200">Parteneri financiari și bancari</strong> (ex. bănci, IFN-uri de credit auto/leasing) – doar atunci când solicitați expres finanțare.</li>
              <li><strong className="text-gray-900 dark:text-gray-200">Furnizori de servicii IT, găzduire web (hosting), baze de date (Supabase) și contabilitate</strong>, în calitate de persoane împuternicite.</li>
              <li><strong className="text-gray-900 dark:text-gray-200">Autorități și instituții publice</strong> (ANAF, DRPCIV, instanțe), doar atunci când există o obligație legală.</li>
            </ul>

            <h3 className="text-lg font-display font-semibold text-gray-900 dark:text-white mb-3">
              Servicii terțe integrate pe site:
            </h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-gray-900 dark:text-gray-200">Google Fonts (Google Ireland Limited / Google LLC):</strong> Utilizăm serviciul Google Fonts pentru încărcarea uniformă și rapidă a fonturilor tipografice pe site. La accesarea paginilor, browserul stabilește o conexiune către serverele Google pentru descărcarea fonturilor, ceea ce presupune transmiterea adresei IP și a informațiilor tehnice ale browserului.
              </li>
              <li>
                <strong className="text-gray-900 dark:text-gray-200">Google Analytics (Google Ireland Limited / Google LLC):</strong> Utilizat pentru analiza anonimizată a traficului pe site. Acest serviciu este activat <strong>exclusiv după acordarea consimțământului</strong> dumneavoastră prin bannerul de cookie-uri. Mai multe detalii găsiți în{' '}
                <Link to="/cookie-policy" className="text-gold-500 hover:underline font-semibold">
                  Politica de Cookie-uri
                </Link>.
              </li>
              <li>
                <strong className="text-gray-900 dark:text-gray-200">Google Maps:</strong> Integrat în pagina de Contact pentru afișarea hărților interactive ale locațiilor Autoparc RolCris.
              </li>
            </ul>
          </section>

          {/* 6. Transferuri în afara SEE */}
          <section className="border-b border-gray-100 dark:border-white/5 pb-8">
            <h2 className="text-2xl font-display font-semibold text-gray-900 dark:text-white mb-4">
              6. Transferuri de date în afara Spațiului Economic European (SEE)
            </h2>
            <p className="mb-3">
              În principal, datele dumneavoastră cu caracter personal sunt stocate și prelucrate pe teritoriul României și al Uniunii Europene / Spațiului Economic European (SEE).
            </p>
            <p>
              Anumiți furnizori de servicii tehnice utilizați pe site (precum <strong className="text-gray-900 dark:text-gray-200">Google LLC</strong> pentru Google Fonts, Google Analytics și Google Maps, sau furnizori de infrastructură cloud) pot procesa date tehnice (de exemplu adresa IP) pe servere situate în Statele Unite ale Americii (în afara SEE). Orice astfel de transfer se realizează exclusiv în condiții de securitate conforme cu capitolul V din GDPR, în baza <strong className="text-gray-900 dark:text-gray-200">Cadrului UE–SUA privind confidențialitatea datelor (EU–US Data Privacy Framework)</strong> și/sau a <strong className="text-gray-900 dark:text-gray-200">Clauzelor Contractuale Standard (SCC)</strong> aprobate de Comisia Europeană.
            </p>
          </section>

          {/* 7. Durata stocării */}
          <section className="border-b border-gray-100 dark:border-white/5 pb-8">
            <h2 className="text-2xl font-display font-semibold text-gray-900 dark:text-white mb-4">
              7. Durata stocării datelor
            </h2>
            <p className="mb-4">Stocăm datele dumneavoastră doar pe perioada necesară îndeplinirii scopurilor pentru care au fost colectate sau cât impune legea:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-gray-900 dark:text-gray-200">Formulare de contact, programări și solicitări de ofertă:</strong> maximum <strong>12 luni</strong> de la ultima interacțiune, cu excepția cazului în care se încheie un contract.</li>
              <li><strong className="text-gray-900 dark:text-gray-200">Documente contractuale, garanții și facturi fiscale:</strong> între <strong>5 și 10 ani</strong> de la încheierea exercițiului financiar, conform obligațiilor legale fiscale și contabile din România.</li>
              <li><strong className="text-gray-900 dark:text-gray-200">Cookie-uri și date de analiză (Google Analytics):</strong> conform termenelor menționate în Politica de Cookie-uri (între durata sesiunii și maximum 24 de luni) sau până la retragerea consimțământului dumneavoastră.</li>
            </ul>
          </section>

          {/* 8. Drepturile persoanei vizate */}
          <section className="border-b border-gray-100 dark:border-white/5 pb-8">
            <h2 className="text-2xl font-display font-semibold text-gray-900 dark:text-white mb-4">
              8. Drepturile dumneavoastră (conform GDPR)
            </h2>
            <p className="mb-4">În temeiul Regulamentului (UE) 2016/679, beneficiați de următoarele drepturi privind datele dumneavoastră:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-gray-900 dark:text-gray-200">Dreptul de acces (art. 15 GDPR):</strong> Să obțineți confirmarea prelucrării datelor și o copie a acestora.</li>
              <li><strong className="text-gray-900 dark:text-gray-200">Dreptul la rectificare (art. 16 GDPR):</strong> Să solicitați corectarea datelor inexacte sau completarea celor incomplete.</li>
              <li><strong className="text-gray-900 dark:text-gray-200">Dreptul la ștergere – „dreptul de a fi uitat” (art. 17 GDPR):</strong> Să solicitați ștergerea datelor atunci când nu mai sunt necesare sau când vă retrageți consimțământul (în limitele obligațiilor legale de arhivare).</li>
              <li><strong className="text-gray-900 dark:text-gray-200">Dreptul la restricționarea prelucrării (art. 18 GDPR):</strong> Să solicitați limitarea prelucrării datelor în cazurile prevăzute de lege.</li>
              <li><strong className="text-gray-900 dark:text-gray-200">Dreptul la portabilitatea datelor (art. 20 GDPR):</strong> Să primiți datele furnizate într-un format structurat, utilizat în mod curent și care poate fi citit automat, sau transmiterea acestora către alt operator.</li>
              <li><strong className="text-gray-900 dark:text-gray-200">Dreptul la opoziție (art. 21 GDPR):</strong> Să vă opuneți prelucrării întemeiate pe interesul legitim sau în scop de marketing direct.</li>
              <li><strong className="text-gray-900 dark:text-gray-200">Dreptul de a nu face obiectul unei decizii bazate exclusiv pe prelucrare automată (art. 22 GDPR):</strong> Nu luăm decizii automate cu efecte juridice asupra dumneavoastră.</li>
            </ul>
            <p className="mt-4">
              Pentru exercitarea oricăruia dintre aceste drepturi, ne puteți trimite o solicitare scrisă la{' '}
              <a href="mailto:autoparcrolcris@gmail.com" className="text-gold-500 hover:underline font-semibold">
                autoparcrolcris@gmail.com
              </a>. Vom răspunde în termen de cel mult 30 de zile calendaristice.
            </p>
          </section>

          {/* 9. Retragerea consimțământului */}
          <section className="border-b border-gray-100 dark:border-white/5 pb-8">
            <h2 className="text-2xl font-display font-semibold text-gray-900 dark:text-white mb-4">
              9. Retragerea consimțământului
            </h2>
            <p className="mb-4">
              Atunci când prelucrarea datelor dumneavoastră se bazează pe consimțământ (de exemplu, pentru cookie-urile de statistică și marketing), aveți <strong className="text-gray-900 dark:text-gray-200">dreptul de a vă retrage acordul în orice moment</strong>, simplu și gratuit. Retragerea consimțământului nu afectează legalitatea prelucrării efectuate pe baza consimțământului înainte de retragerea acestuia.
            </p>
            <p className="mb-4">
              Vă puteți retrage sau modifica consimțământul prin e-mail la{' '}
              <a href="mailto:autoparcrolcris@gmail.com" className="text-gold-500 hover:underline font-semibold">
                autoparcrolcris@gmail.com
              </a>{' '}
              sau direct din panoul de preferințe cookie:
            </p>
            <button
              type="button"
              onClick={openCookieSettings}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-600 text-black font-bold text-sm transition-all shadow-md"
            >
              <Settings size={16} />
              Modifică sau retrage acordul Cookie
            </button>
          </section>

          {/* 10. Plângere la ANSPDCP */}
          <section className="border-b border-gray-100 dark:border-white/5 pb-8">
            <h2 className="text-2xl font-display font-semibold text-gray-900 dark:text-white mb-4">
              10. Dreptul de a depune o plângere la ANSPDCP
            </h2>
            <p className="mb-4">
              Dacă considerați că drepturile dumneavoastră privind protecția datelor cu caracter personal au fost încălcate, aveți dreptul de a depune o plângere la autoritatea de supraveghere competentă din România:
            </p>
            <div className="bg-gray-50 dark:bg-white/5 p-5 rounded-xl border border-gray-100 dark:border-white/10">
              <p className="font-bold text-gray-900 dark:text-white mb-2">
                Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP)
              </p>
              <ul className="space-y-1.5">
                <li><strong className="text-gray-900 dark:text-gray-200">Adresă:</strong> B-dul G-ral. Gheorghe Magheru nr. 28-30, Sector 1, cod poștal 010336, București, România</li>
                <li><strong className="text-gray-900 dark:text-gray-200">Telefon:</strong> +40.318.059.211 / +40.318.059.212</li>
                <li><strong className="text-gray-900 dark:text-gray-200">E-mail:</strong> anspdcp@dataprotection.ro</li>
                <li>
                  <strong className="text-gray-900 dark:text-gray-200">Website:</strong>{' '}
                  <a
                    href="https://www.dataprotection.ro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold-500 hover:underline font-semibold"
                  >
                    www.dataprotection.ro
                  </a>
                </li>
              </ul>
            </div>
          </section>

          {/* 11. Securitatea datelor */}
          <section>
            <h2 className="text-2xl font-display font-semibold text-gray-900 dark:text-white mb-4">
              11. Securitatea datelor
            </h2>
            <p>
              ROL CRIS AUTO SRL implementează măsuri tehnice și organizatorice adecvate (conexiune criptată HTTPS/SSL, controlul accesului, backup-uri periodice) pentru a proteja datele dumneavoastră cu caracter personal împotriva accesului neautorizat, pierderii, divulgării sau distrugerii accidentale.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
