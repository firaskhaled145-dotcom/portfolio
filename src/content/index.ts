/** Alle Texte der Website. Deutsch gibt die Struktur vor, Englisch muss ihr folgen. */

declare const __CV__: boolean, __PHOTO__: boolean; // aus vite.config.ts

export const site = {
  name: 'Firas Abu Khaled',
  mail: 'firas.khaled145@gmail.com',
  cv: __CV__ ? 'Lebenslauf.pdf' : null, // Datei: public/Lebenslauf.pdf
  photo: __PHOTO__ ? 'img/foto.jpg' : null, // Datei: public/img/foto.jpg, Format 4:5
  school: 'Technische Hochschule Würzburg-Schweinfurt',
};

const de = {
  meta: {
    home: ['Firas Abu Khaled – Automatisierung, Regelungstechnik, eingebettete Systeme', 'Firas Abu Khaled, B.Eng. Elektro- und Informationstechnik im Raum Würzburg. Schwerpunkte: Automatisierung, Regelungstechnik und eingebettete Systeme.'],
    imprint: ['Impressum – Firas Abu Khaled', 'Impressum der Portfolio-Website von Firas Abu Khaled.'],
    privacy: ['Datenschutzerklärung – Firas Abu Khaled', 'Datenschutzerklärung der Portfolio-Website von Firas Abu Khaled.'],
  },
  ui: {
    skip: 'Zum Inhalt springen', menu: 'Menü', close: 'Schließen', nav: 'Hauptnavigation', lang: 'Sprache',
    dark: 'Dunkles Design einschalten', light: 'Helles Design einschalten', legal: 'Rechtliches', home: 'Zur Startseite',
  },
  nav: { profil: 'Profil', projekt: 'Bachelorarbeit', praxis: 'Praxis', labor: 'Labor', kenntnisse: 'Kenntnisse', ausbildung: 'Ausbildung', kontakt: 'Kontakt' },
  cta: { contact: 'Kontakt aufnehmen', cv: 'Lebenslauf herunterladen' },
  hero: {
    fields: 'Automatisierung, Regelungstechnik und eingebettete Systeme',
    degree: 'B.Eng. Elektro- und Informations\u00ADtechnik',
    photoAlt: 'Porträtfoto von Firas Abu Khaled', photoTodo: '[TODO: Foto]',
  },
  sim: {
    label: 'Vereinfachte Simulation: Ein Ball balanciert auf einem angetriebenen Rad. Der Winkel Phi beschreibt die Abweichung des Balls von der Senkrechten.',
    plot: 'Verlauf des Ballwinkels in den letzten sechs Sekunden',
    title: 'Ball on the Wheel', angle: 'Ballwinkel', note: 'Vereinfachte Simulation, keine Messdaten',
    controller: 'Regler', on: 'ein', off: 'aus', kick: 'Ball anstoßen', speed: 'Reglerdynamik', slow: 'langsam', fast: 'schnell',
    hint: 'Zeiger über das Rad bewegen oder tippen, um den Ball zu stören.',
    still: 'Standbild wegen reduzierter Bewegung: Der Regler bringt den angestoßenen Ball zurück ins Gleichgewicht.',
    fallen: 'Ohne Regelung fällt der Ball.', again: 'Regler einschalten',
  },
  profile: {
    h: 'Profil',
    text: 'Ich habe Elektro- und Informationstechnik mit den Schwerpunkten Automatisierung & Robotik sowie Automatisierung & eingebettete Systeme studiert. In Praxissemester, Laborprojekten und Bachelorarbeit habe ich praktische Erfahrung vom Reglerentwurf bis zur Inbetriebnahme gesammelt.',
    goal: 'Ich suche eine Vollzeitstelle in der Automatisierung, SPS-\u2060Programmierung oder Softwareentwicklung.',
    facts: [
      ['Abschluss', 'B.Eng. Elektro- und Informationstechnik, 2023'],
      ['Gesucht', 'Vollzeitstelle'],
      ['Region', 'Raum Würzburg'],
      ['Sprachen', 'Deutsch, Arabisch, Englisch, Französisch (Grundkenntnisse)'],
      ['Führerschein', 'Klasse B'],
    ],
  },
  project: {
    kind: 'Bachelorarbeit, März–Juli 2023',
    steps: [
      { h: 'Die Aufgabe', p: 'Antriebsregelung für den Versuchsstand „Ball on the Wheel“ entwickeln und erproben sowie eine Regelungsstrategie umsetzen. Grundlage ist eine permanentmagneterregte Synchronmaschine (PMSM).' },
      { h: 'Feldorientierte Regelung in MATLAB', p: 'Feldorientierte Regelung (FOC) der Synchronmaschine, entwickelt in MATLAB.' },
      { h: 'Regler in C', p: 'Der Regler ist in C programmiert.' },
      { h: 'Funktionsprüfung im Regelkreis', p: 'Geprüft wurde der gesamte Regelkreis: SPS-Schnittstelle, Regler, Motor und Motorverstärker.' },
    ],
    loop: {
      h: 'Regelkreis des Versuchsstands',
      alt: 'Blockschaltbild: Der Sollwert wird mit dem Messwert verglichen. Die Abweichung geht an den Regler, dann über den Motorverstärker an den Motor, der das Rad mit dem Ball antreibt. Die Sensorrückführung liefert den Messwert zurück zum Vergleich.',
      set: 'Sollwert', ctrl: 'Regler', ctrlSub: 'in C', amp: 'Motorverstärker', motor: 'Motor', motorSub: 'PMSM', plant: 'Ball / Rad', sensor: 'Sensorrückführung',
      live: 'Werte aus der Simulation oben, keine Messdaten.',
    },
  },
  practice: {
    h: 'Praxis\u00ADerfahrung', title: 'Digitalisierung und Prozessautomatisierung',
    meta: ['Praxissemester', 'Sept. 2022 – Feb. 2023', 'Tanna, Thüringen'], todo: '[TODO: Name des Unternehmens]',
    tasks: ['Einrichtung und Inbetriebnahme eines Pixargus-Systems', 'Prozessbewertung der Inline-Messung', 'Technische Zeichnungen für ein Inline-Messmodul', 'Fehlersuche und Fehlerbehebung'],
    sketch: 'Prinzipskizze einer optischen Inline-Messung, nicht die reale Anlage.',
    sketchAlt: 'Prinzipskizze: Vier Kameras erfassen den Querschnitt eines Profils. Breite b und Höhe h sind bemaßt.',
  },
  lab: {
    h: 'Labor\u00ADprojekte', tabs: 'Themen der Laborprojekte',
    topics: [
      { id: 'steuerung', name: 'Steuerungstechnik', items: ['Aufzugssteuerung in AWL', 'Ablaufsteuerung mit GRAFCET', 'Online-Teachen eines KUKA-Industrieroboters'], fig: 'Ablaufkette nach GRAFCET' },
      { id: 'regelung', name: 'Regelungstechnik', items: ['Rapid Control Prototyping mit MATLAB/Simulink', 'Temperaturregelung', 'Drehzahlregelung einer Gleichstrommaschine', 'Entwurf klassischer Regler'], fig: 'Sprungantwort eines Regelkreises' },
      { id: 'embedded', name: 'Embedded Systems', items: ['MSP430: Polling und Interrupts im Vergleich', 'Task-Management, Synchronisation und Kommunikation'], fig: 'Reaktion bei Polling und bei Interrupt' },
      { id: 'auto', name: 'Automatisierung', items: ['Ampelsteuerung mit LabVIEW', 'Elektromagnetische Verträglichkeit (EMV)', 'Ein- und Vierquadrantensteller zur Motoransteuerung'], fig: 'Vierquadrantensteller mit Motor' },
      { id: 'mess', name: 'Messtechnik', items: ['Messungen mit dem Oszilloskop', 'Operationsverstärkerschaltungen', 'PWM-Drehzahlsteuerung eines Motors', 'Simulation von Halbleiterdioden'], fig: 'PWM-Signal und Mittelwert am Oszilloskop' },
    ],
    figs: { event: 'Ereignis', setpoint: 'Sollwert', mean: 'Mittelwert' },
  },
  skills: {
    h: 'Kenntnisse',
    groups: [
      { name: 'Automatisierung', items: ['SPS', 'SIMATIC', 'AWL', 'GRAFCET', 'KUKA (Grundkenntnisse)'] },
      { name: 'Programmierung', items: ['C', 'VHDL'] },
      { name: 'Simulation & Messtechnik', items: ['MATLAB/Simulink', 'LabVIEW', 'NeuroCheck'] },
      { name: 'Office', items: ['Word', 'Excel', 'PowerPoint'] },
      { name: 'Sprachen', items: ['Deutsch', 'Arabisch', 'Englisch', 'Französisch (Grundkenntnisse)'] },
    ],
  },
  edu: {
    h: 'Ausbildung',
    items: [
      { from: '2018', to: '2023', when: 'Okt. 2018 – Juli 2023', title: 'B.Eng. Elektro- und Informationstechnik', where: site.school, note: 'Schwerpunkte: Automatisierung & Robotik, Automatisierung & eingebettete Systeme',
        parts: [['Sept. 2022 – Feb. 2023', 'Praxissemester in Tanna', '#praxis'], ['März – Juli 2023', 'Bachelorarbeit „Ball on the Wheel“', '#projekt']] },
      { from: '2007', to: '2010', when: 'Sept. 2007 – Aug. 2010', title: 'Studium der Informatik', where: 'Damaskus, Syrien', note: '6 Semester, ohne Abschluss', parts: [] as string[][] },
    ],
  },
  contact: {
    h: 'Kontakt', lead: 'Schreiben Sie mir eine E-Mail.', copy: 'Adresse kopieren', copied: 'Kopiert', manual: 'Bitte die Adresse markieren und kopieren.',
    facts: [['Region', 'Raum Würzburg'], ['Führerschein', 'Klasse B']],
  },
  // RECHTSSEITEN AUS: foot: { imprint: 'Impressum', privacy: 'Datenschutz' },
  /* RECHTSSEITEN AUS: Impressum und Datenschutz sind auskommentiert.
  legal: {
    notice: 'Entwurf mit Platzhaltern. Vor der Veröffentlichung alle [TODO]-Angaben ergänzen und rechtlich prüfen lassen.',
    back: 'Zurück zur Startseite', mail: 'E-Mail:',
    imprint: {
      h: 'Impressum',
      blocks: [
        ['Angaben gemäß § 5 DDG', site.name, '[TODO: ladungsfähige Anschrift mit Straße, Postleitzahl und Ort]'],
        ['Kontakt', '@mail', '[TODO: prüfen, ob ein zweiter schneller Kontaktweg nötig ist]'],
      ],
    },
    privacy: {
      h: 'Datenschutz\u00ADerklärung',
      blocks: [
        ['Verantwortlicher', site.name, '[TODO: Anschrift wie im Impressum]', '@mail'],
        ['Hosting und Server-Logfiles', 'Diese Website wird über GitHub Pages bereitgestellt. Anbieter ist GitHub: GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA, und GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Niederlande.', 'Beim Aufruf einer Seite protokolliert und speichert GitHub nach eigenen Angaben die IP-Adresse der Besucher zu Sicherheitszwecken. Technisch bedingt werden dabei auch Datum und Uhrzeit, die abgerufene Datei und der Browsertyp übertragen.', 'Dabei können Daten in die USA übermittelt werden. GitHub stützt sich nach eigenen Angaben auf die Standardvertragsklauseln der Europäischen Kommission und nimmt am EU-U.S. Data Privacy Framework teil. Weitere Angaben stehen in der Datenschutzerklärung von GitHub: https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement', 'Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse liegt im sicheren und zuverlässigen Betrieb der Website.', '[TODO: Speicherdauer der Logdaten bei GitHub klären]', '[TODO: prüfen, ob ein Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO mit GitHub nötig ist und besteht]'],
        ['Kontakt per E-Mail', 'Wenn Sie mir eine E-Mail schreiben, verarbeite ich Ihre Angaben, um Ihre Nachricht zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit es um einen möglichen Vertrag geht, sonst Art. 6 Abs. 1 lit. f DSGVO.', '[TODO: E-Mail-Anbieter nennen (die Adresse liegt bei Gmail) und mögliche Übermittlung in Drittländer angeben]', '[TODO: Löschfrist festlegen]'],
        ['Speicherung in Ihrem Browser', 'Wenn Sie die Sprache oder das Farbschema umstellen, speichert Ihr Browser diese Auswahl lokal (localStorage, Schlüssel „lang“ und „theme“). Die Werte werden nicht an den Server übertragen. Sie können sie jederzeit in den Browsereinstellungen löschen. Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG.'],
        ['Keine Cookies, kein Tracking, keine externen Inhalte', 'Diese Website setzt keine Cookies und verwendet keine Analyse- oder Werbedienste. Schriften, Bilder und Skripte werden ausschließlich von derselben Adresse geladen wie diese Website.'],
        ['Ihre Rechte', 'Nach der DSGVO haben Sie das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21).', 'Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO). [TODO: zuständige Behörde eintragen; für private Stellen in Bayern ist es das Bayerische Landesamt für Datenschutzaufsicht]', 'Stand: [TODO: Datum]'],
      ],
    },
  },
  */
};

export type Content = typeof de;

const en: Content = {
  meta: {
    home: ['Firas Abu Khaled – Automation, control engineering, embedded systems', 'Firas Abu Khaled, B.Eng. in Electrical Engineering and Information Technology, based in the Würzburg area. Focus: automation, control engineering and embedded systems.'],
    imprint: ['Legal notice – Firas Abu Khaled', 'Legal notice for the portfolio website of Firas Abu Khaled.'],
    privacy: ['Privacy policy – Firas Abu Khaled', 'Privacy policy for the portfolio website of Firas Abu Khaled.'],
  },
  ui: {
    skip: 'Skip to content', menu: 'Menu', close: 'Close', nav: 'Main navigation', lang: 'Language',
    dark: 'Switch to dark theme', light: 'Switch to light theme', legal: 'Legal', home: 'Home page',
  },
  nav: { profil: 'Profile', projekt: 'Bachelor’s thesis', praxis: 'Experience', labor: 'Lab', kenntnisse: 'Skills', ausbildung: 'Education', kontakt: 'Contact' },
  cta: { contact: 'Get in touch', cv: 'Download CV' },
  hero: {
    fields: 'Automation, control engineering and embedded systems',
    degree: 'B.Eng. in Electrical Engineering and Information Technology',
    photoAlt: 'Portrait photo of Firas Abu Khaled', photoTodo: '[TODO: photo]',
  },
  sim: {
    label: 'Simplified simulation: a ball balances on a driven wheel. The angle phi is the ball’s deviation from the vertical.',
    plot: 'Ball angle over the last six seconds',
    title: 'Ball on the Wheel', angle: 'Ball angle', note: 'Simplified simulation, not measured data',
    controller: 'Controller', on: 'on', off: 'off', kick: 'Nudge the ball', speed: 'Controller dynamics', slow: 'slow', fast: 'fast',
    hint: 'Move the pointer across the wheel or tap it to disturb the ball.',
    still: 'Still image because reduced motion is on: the controller brings the nudged ball back to balance.',
    fallen: 'Without control, the ball falls.', again: 'Switch the controller on',
  },
  profile: {
    h: 'Profile',
    text: 'I studied Electrical Engineering and Information Technology, specialising in Automation & Robotics and in Automation & Embedded Systems. My internship semester, lab projects and bachelor’s thesis gave me hands-on experience from controller design to commissioning.',
    goal: 'I am looking for a full-time role in automation, PLC programming or software development.',
    facts: [
      ['Degree', 'B.Eng. in Electrical Engineering and Information Technology, 2023'],
      ['Looking for', 'Full-time role'],
      ['Region', 'Würzburg area'],
      ['Languages', 'German, Arabic, English, French (basics)'],
      ['Driving licence', 'Class B'],
    ],
  },
  project: {
    kind: 'Bachelor’s thesis, March–July 2023',
    steps: [
      { h: 'The task', p: 'Develop and test the drive control for the “Ball on the Wheel” test rig and implement a control strategy. It is based on a permanent-magnet synchronous machine (PMSM).' },
      { h: 'Field-oriented control in MATLAB', p: 'Field-oriented control (FOC) of the synchronous machine, developed in MATLAB.' },
      { h: 'Controller in C', p: 'The controller is programmed in C.' },
      { h: 'Functional testing in the loop', p: 'The complete control loop was tested: PLC interface, controller, motor and motor amplifier.' },
    ],
    loop: {
      h: 'Control loop of the test rig',
      alt: 'Block diagram: the setpoint is compared with the measured value. The error goes to the controller, then through the motor amplifier to the motor, which drives the wheel with the ball. Sensor feedback returns the measured value to the comparison.',
      set: 'Setpoint', ctrl: 'Controller', ctrlSub: 'in C', amp: 'Motor amplifier', motor: 'Motor', motorSub: 'PMSM', plant: 'Ball / wheel', sensor: 'Sensor feedback',
      live: 'Values from the simulation above, not measured data.',
    },
  },
  practice: {
    h: 'Practical experience', title: 'Digitalisation and process automation',
    meta: ['Internship semester', 'Sept. 2022 – Feb. 2023', 'Tanna, Thuringia'], todo: '[TODO: company name]',
    tasks: ['Setup and commissioning of a Pixargus system', 'Process evaluation of inline measurement', 'Technical drawings for an inline measurement module', 'Troubleshooting'],
    sketch: 'Principle sketch of optical inline measurement, not the actual system.',
    sketchAlt: 'Principle sketch: four cameras capture the cross-section of a profile. Width b and height h are dimensioned.',
  },
  lab: {
    h: 'Lab projects', tabs: 'Lab project topics',
    topics: [
      { id: 'steuerung', name: 'PLC and sequence control', items: ['Elevator control in STL (AWL)', 'Sequence control with GRAFCET', 'Online teaching of a KUKA industrial robot'], fig: 'Step sequence in GRAFCET' },
      { id: 'regelung', name: 'Control engineering', items: ['Rapid control prototyping with MATLAB/Simulink', 'Temperature control', 'Speed control of a DC machine', 'Design of classical controllers'], fig: 'Step response of a control loop' },
      { id: 'embedded', name: 'Embedded systems', items: ['MSP430: polling compared with interrupts', 'Task management, synchronisation and communication'], fig: 'Response with polling and with an interrupt' },
      { id: 'auto', name: 'Automation', items: ['Traffic light control in LabVIEW', 'Electromagnetic compatibility (EMC)', 'One- and four-quadrant converters for motor control'], fig: 'Four-quadrant converter with motor' },
      { id: 'mess', name: 'Measurement', items: ['Measurements with an oscilloscope', 'Operational amplifier circuits', 'PWM motor speed control', 'Semiconductor diode simulation'], fig: 'PWM signal and mean value on an oscilloscope' },
    ],
    figs: { event: 'Event', setpoint: 'Setpoint', mean: 'Mean value' },
  },
  skills: {
    h: 'Skills',
    groups: [
      { name: 'Automation', items: ['PLC', 'SIMATIC', 'STL (AWL)', 'GRAFCET', 'KUKA (basics)'] },
      { name: 'Programming', items: ['C', 'VHDL'] },
      { name: 'Simulation & measurement', items: ['MATLAB/Simulink', 'LabVIEW', 'NeuroCheck'] },
      { name: 'Office', items: ['Word', 'Excel', 'PowerPoint'] },
      { name: 'Languages', items: ['German', 'Arabic', 'English', 'French (basics)'] },
    ],
  },
  edu: {
    h: 'Education',
    items: [
      { from: '2018', to: '2023', when: 'Oct. 2018 – July 2023', title: 'B.Eng. in Electrical Engineering and Information Technology', where: site.school, note: 'Focus: Automation & Robotics, Automation & Embedded Systems',
        parts: [['Sept. 2022 – Feb. 2023', 'Internship semester in Tanna', '#praxis'], ['March – July 2023', 'Bachelor’s thesis “Ball on the Wheel”', '#projekt']] },
      { from: '2007', to: '2010', when: 'Sept. 2007 – Aug. 2010', title: 'Computer science studies', where: 'Damascus, Syria', note: '6 semesters, no degree', parts: [] },
    ],
  },
  contact: {
    h: 'Contact', lead: 'Send me an email.', copy: 'Copy address', copied: 'Copied', manual: 'Please select and copy the address.',
    facts: [['Region', 'Würzburg area'], ['Driving licence', 'Class B']],
  },
  // RECHTSSEITEN AUS: foot: { imprint: 'Legal notice', privacy: 'Privacy policy' },
  /* RECHTSSEITEN AUS: Impressum und Datenschutz sind auskommentiert.
  legal: {
    notice: 'Draft with placeholders. Complete all [TODO] entries and have them checked legally before publishing.',
    back: 'Back to the home page', mail: 'Email:',
    imprint: {
      h: 'Legal notice',
      blocks: [
        ['Information according to Section 5 DDG', site.name, '[TODO: postal address where legal documents can be served: street, postcode, town]'],
        ['Contact', '@mail', '[TODO: check whether a second quick means of contact is required]'],
      ],
    },
    privacy: {
      h: 'Privacy policy',
      blocks: [
        ['Controller', site.name, '[TODO: postal address, as in the legal notice]', '@mail'],
        ['Hosting and server log files', 'This website is served through GitHub Pages. The provider is GitHub: GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA, and GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, the Netherlands.', 'According to GitHub, it logs and stores visitors’ IP addresses for security purposes when a page is opened. For technical reasons, the date and time, the requested file and the browser type are transmitted as well.', 'Data may be transferred to the USA in the process. According to GitHub, it relies on the European Commission’s standard contractual clauses and takes part in the EU-U.S. Data Privacy Framework. Further details are in GitHub’s privacy statement: https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement', 'The legal basis is Art. 6(1)(f) GDPR. The legitimate interest is the secure and reliable operation of the website.', '[TODO: clarify how long GitHub stores the log data]', '[TODO: check whether a data processing agreement with GitHub under Art. 28 GDPR is required and in place]'],
        ['Contact by email', 'If you send me an email, I process the details you provide in order to answer your message. The legal basis is Art. 6(1)(b) GDPR where the message concerns a possible contract, otherwise Art. 6(1)(f) GDPR.', '[TODO: name the email provider (the address is with Gmail) and any transfer to third countries]', '[TODO: set a deletion period]'],
        ['Storage in your browser', 'If you change the language or the colour scheme, your browser stores this choice locally (localStorage, keys “lang” and “theme”). The values are not sent to the server. You can delete them at any time in your browser settings. The legal basis is Section 25(2) no. 2 TDDDG.'],
        ['No cookies, no tracking, no external content', 'This website sets no cookies and uses no analytics or advertising services. Fonts, images and scripts are all loaded from the same address as this website.'],
        ['Your rights', 'Under the GDPR you have the right to access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20) and to object to processing based on legitimate interests (Art. 21).', 'You can also lodge a complaint with a data protection supervisory authority (Art. 77 GDPR). [TODO: add the competent authority; for private bodies in Bavaria this is the Bayerisches Landesamt für Datenschutzaufsicht]', 'Last updated: [TODO: date]'],
      ],
    },
  },
  */
};

export const content = { de, en };
export type Lang = keyof typeof content;
export type PageId = 'home' | 'imprint' | 'privacy';
