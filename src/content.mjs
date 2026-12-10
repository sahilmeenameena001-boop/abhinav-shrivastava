// All copy for the site lives here. Run `npm run pages` after editing.
// Facts about the advocate are taken from his earlier website (abhinavshrivastava.com, read 10 Dec 2026)
// and reworded. The practice pages and the note on the Supreme Court's jurisdictions are general legal
// information. Legal procedures are written as proper nouns (Bail, Appeal, Writ Petition).

export const site = {
  name: 'Abhinav Shrivastava',
  role: 'Advocate-on-Record',
  court: 'Supreme Court of India',
  city: 'New Delhi',
  url: 'https://abhinavshrivastava.com',
  since: 2011,
  enrolment: 'D/817/11',
  phone: '+91 97177 63822',
  landline: '011 3573 6719',
  email: 'office.shrivastava@gmail.com',
  address: 'Ground Floor, A-04, Mahesh Apartment, Vasundhara Enclave, Delhi 110096',
  hours: '9.30 am to 7.30 pm',
  clerk: { name: 'Mr. Mahesh Upadhyay', role: 'Manager (Clerk)', phone: '+91 88603 70730' },
  social: [
    ['LinkedIn', 'https://www.linkedin.com/in/aorabhinavshrivastava/'],
    ['X', 'https://twitter.com/counsel_Abhinav'],
    ['Instagram', 'https://www.instagram.com/advocateabhinavshrivastava/'],
    ['Facebook', 'https://www.facebook.com/AbhinavShrivastavaOfficial'],
  ],
  formEndpoint: '', // a form service URL; while empty the form opens the visitor's email app
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Profile', href: '/profile/' },
  { label: 'Practice', href: '/practice/' },
  { label: 'Contact', href: '/contact/' },
];

export const hero = {
  lead: 'An independent counsel in New Delhi, in practice since 2011. He files and argues matters before the Supreme Court of India and appears in the High Courts and the District Courts.',
};

export const statement =
  'Every case that reaches the Supreme Court has already been decided once. The work here is to find the question of law inside it, state it plainly, and put it before the Court on a record that holds.';

// The four subject areas named on his earlier site.
export const practice = [
  {
    slug: 'constitutional-law',
    title: 'Constitutional Law',
    art: 'chakra',
    short: 'Writ Petitions, challenges to laws and State action, and Appeals on questions of constitutional law.',
    intro:
      'The Constitution is the measure of every law and every act of the State. This practice covers Writ Petitions before the Supreme Court and the High Courts, challenges to statutes, rules and executive orders, and Appeals that turn on a constitutional question.',
    points: [
      ['Writ Petitions', 'Petitions under Article 32 before the Supreme Court and under Article 226 before the High Courts.'],
      ['Fundamental rights', 'Enforcement of the rights to equality, liberty, speech, trade and religion against the State.'],
      ['Validity of laws', 'Challenges to Acts, rules, notifications and policy on constitutional grounds.'],
      ['Service and public law', 'Disputes over appointment, promotion and discipline in public employment, and over government contracts and tenders.'],
      ['Special Leave Petitions', 'Petitions under Article 136 against High Court judgments in Writ matters.'],
    ],
    laws: ['Constitution of India', 'Supreme Court Rules, 2013'],
  },
  {
    slug: 'criminal-law',
    title: 'Criminal Law',
    art: 'key',
    short: 'Criminal Appeals, Special Leave Petitions, Bail, Quashing and Transfer Petitions.',
    intro:
      'A criminal case puts liberty and reputation at stake from the first day. This practice runs from Bail and Quashing before the High Court to Criminal Appeals and Special Leave Petitions before the Supreme Court.',
    points: [
      ['Criminal Appeals', 'Appeals against Conviction, Acquittal and Sentence before the Supreme Court and the High Court.'],
      ['Special Leave Petitions (Criminal)', 'Petitions to the Supreme Court against orders and judgments in criminal cases.'],
      ['Bail', 'Regular Bail, Anticipatory Bail and suspension of Sentence pending Appeal.'],
      ['Quashing', 'Petitions to quash FIRs, complaints and proceedings that are an abuse of the process of court.'],
      ['Transfer Petitions', 'Transfer of criminal cases from a court in one State to a court in another.'],
      ['Trials', 'Defence and prosecution of complaints at Trial before the District Courts.'],
    ],
    laws: ['Bharatiya Nyaya Sanhita, 2023', 'Bharatiya Nagarik Suraksha Sanhita, 2023', 'Bharatiya Sakshya Adhiniyam, 2023'],
  },
  {
    slug: 'commercial-business-law',
    title: 'Commercial & Business Law',
    art: 'seal',
    short: 'Arbitration, company and insolvency matters, contract disputes and statutory Appeals.',
    intro:
      'Commercial disputes are decided on documents and on time. This practice covers Arbitration and the court proceedings around it, company and insolvency matters, contract disputes, and statutory Appeals from tribunals to the Supreme Court.',
    points: [
      ['Arbitration', 'Appointment of arbitrators, interim relief, and challenge to and enforcement of awards.'],
      ['Company and insolvency matters', 'Petitions and Appeals under company and insolvency law.'],
      ['Contract disputes', 'Commercial Suits and claims arising from supply, construction and service contracts.'],
      ['Public sector undertakings', 'Representation of public sector companies in contractual and regulatory disputes.'],
      ['Statutory Appeals', 'Appeals to the Supreme Court from the orders of tribunals and regulators.'],
    ],
    laws: ['Arbitration and Conciliation Act, 1996', 'Companies Act, 2013', 'Insolvency and Bankruptcy Code, 2016', 'Indian Contract Act, 1872', 'Commercial Courts Act, 2015'],
  },
  {
    slug: 'civil-litigation',
    title: 'General Civil Litigation',
    art: 'gavel',
    short: 'Civil Appeals, Suits, Injunctions and the Review, Curative and Contempt Petitions that follow a judgment.',
    intro:
      'Most disputes between people and businesses are civil disputes. This practice covers Civil Appeals and Special Leave Petitions before the Supreme Court, Suits and Appeals below, and the petitions that follow a judgment.',
    points: [
      ['Civil Appeals', 'First and Second Appeals before the High Court, and Civil Appeals before the Supreme Court.'],
      ['Special Leave Petitions (Civil)', 'Petitions under Article 136 against judgments and orders in civil disputes.'],
      ['Suits', 'Suits for recovery, declaration, Injunction and specific performance.'],
      ['Property disputes', 'Disputes over title, possession, Partition and succession.'],
      ['Review and Curative Petitions', 'Petitions asking the Court to reconsider its own judgment, within the limits the law allows.'],
      ['Contempt and Execution', 'Proceedings to enforce orders and decrees that have not been obeyed.'],
    ],
    laws: ['Code of Civil Procedure, 1908', 'Limitation Act, 1963', 'Specific Relief Act, 1963', 'Transfer of Property Act, 1882'],
  },
];

// His earlier site says the practice covers every jurisdiction of the Supreme Court and names these six.
// The explanation of each is general information on the Constitution of India.
export const jurisdictions = [
  ['Appellate', 'Articles 132 to 134', 'Appeals from the High Courts in constitutional, civil and criminal matters.'],
  ['Extraordinary appellate', 'Article 136', 'Special Leave to Appeal from any judgment or order of any court or tribunal in India.'],
  ['Original', 'Article 131', 'Disputes between the Union and the States, or between States, heard by the Supreme Court first.'],
  ['Extraordinary original', 'Article 32', 'Writ Petitions for the enforcement of fundamental rights, filed directly in the Supreme Court.'],
  ['Inherent', 'Articles 129 and 137', 'The powers of a court of record: Contempt, Review and the Curative Petition.'],
  ['Plenary', 'Article 142', 'The power to pass any order needed to do complete justice in a matter before it.'],
];

export const forums = [
  ['Supreme Court of India', 'The principal court of practice. Matters are filed on record and argued across every jurisdiction of the Court.'],
  ['High Court', 'Regular practice before the High Court at Delhi, and appearances before other High Courts with local counsel.'],
  ['District Courts', 'Civil and criminal Trials and Appeals before the District Courts of Delhi.'],
];
export const forumsNote = 'He also appears before appellate tribunals, commissions and regulators that sit in Delhi.';

export const profile = {
  lead: 'Abhinav Shrivastava is an Advocate-on-Record of the Supreme Court of India. He practises on his own in New Delhi: he runs no law firm and is not a partner in any firm or chamber.',
  body: [
    'He enrolled with the Bar Council of Delhi in 2011 (No. D/817/11) and began independent practice the same year, at the age of 25. Since then he has appeared in criminal, civil and commercial cases before the Supreme Court, which remains his principal court, and before the High Courts, District Courts and tribunals in Delhi.',
    'As an Advocate-on-Record he has briefed and worked alongside many Senior Advocates of the Supreme Court. In 2015 Bharat Heavy Electricals Limited, a Maharatna public sector company, nominated him as its counsel before the Supreme Court, the High Court at Delhi and the courts and tribunals of Delhi.',
    'He is invited to speak at seminars and lecture series at law schools, among them Amity Law School, Gurugram, and Vishwakarma University, Pune.',
  ],
};

export const glance = [
  ['Role', 'Advocate-on-Record, Supreme Court of India'],
  ['Enrolled', '2011 · Bar Council of Delhi, No. D/817/11'],
  ['Practice', 'Independent, sole practitioner'],
  ['Based in', 'New Delhi'],
  ['Courts', 'Supreme Court of India, High Court, District Courts'],
];

export const education = [
  ['Law', 'Bharati Vidyapeeth New Law College, Pune', 'Law degree, awarded first class with an A grade.'],
  ['Diploma', 'ILS Law College, Pune', 'One-year diploma in Medical Jurisprudence and Forensic Sciences, first class.'],
  ['Diploma', 'Bharati Vidyapeeth, Pune', 'Special diploma in corporate laws and cyber laws.'],
  ['Master’s', 'National Law School of India University, Bengaluru', 'Master of Business Laws.'],
];

export const memberships = [
  'Supreme Court Bar Association',
  'Supreme Court Advocates-on-Record Association',
  'Delhi High Court Bar Association',
  'Bar Association of India',
  'Confederation of Indian Bar',
  'International Council of Jurists, London',
];

export const recognition = [
  ['2020', 'Shortlisted, Advocate-on-Record of the Year', 'BW Businessworld Global Legal Summit and Legal Leaders Awards.'],
  ['Moot', 'Best Advocate and Speaker', 'National Corporate Law Moot Court Competition of the National Foundation for Corporate Governance, held at NALSAR University of Law, Hyderabad.'],
  ['Moot', 'Fourth Best Student Advocate', 'Surana & Surana National Trial Advocacy Moot Court Competition, held at NUALS, Kochi.'],
  ['Moot', 'University representative', 'Selected to represent his university at the Stetson International Environmental Moot Court Competition (India rounds, Chennai).'],
];

// Senior counsel his earlier site names as those he has briefed and worked with.
export const seniors = [
  'U.R. Lalit', 'Harish N. Salve', 'Mukul Rohatgi', 'Kapil Sibal', 'Abhishek Manu Singhvi', 'Mahesh Jethmalani', 'Siddharth Luthra',
  'Indu Malhotra', 'S. Guru Krishnakumar', 'Dhruv Mehta', 'Meenakshi Arora', 'Siddharth Aggarwal', 'Anjana Prakash', 'Siddhartha Dave',
];

export const figures = [
  [2011, 'Year of enrolment and of independent practice', false],
  [6, 'Jurisdictions of the Supreme Court covered by the practice', true],
  [6, 'Bar associations and councils of which he is a member', true],
  [4, 'Qualifications in law, from Pune and Bengaluru', true],
];

export const method = [
  ['The brief', 'You set out what happened and what you need. Every paper is read before a view is given.'],
  ['The question', 'The case is reduced to the question of law the Court will actually decide.'],
  ['The record', 'Pleadings, orders and documents are put in order, so the matter is argued on a complete record.'],
  ['The hearing', 'The matter is argued, and you hear the same day what happened and what follows.'],
];

export const faqs = [
  ['What does an Advocate-on-Record do?', 'Under the Supreme Court Rules, 2013, only an Advocate-on-Record may file a matter or a document in the Supreme Court, or act for a party there. The Advocate-on-Record signs the pleadings, receives notices from the Court and answers to it for the conduct of the case.'],
  ['Do I need to come to Delhi?', 'Not for a first conversation. Papers can be sent by email and the matter discussed by phone or video call. If a hearing needs you in person, you will be told well in advance.'],
  ['What should I send first?', 'The judgment or order you want to challenge, with its date, and the main pleadings from the court below. The time allowed for filing is counted from the date of the order.'],
  ['Does the office take matters outside Delhi?', 'Yes. Matters from any State can be taken to the Supreme Court. Before High Courts outside Delhi he appears along with local counsel.'],
];

export const declaration = 'In compliance with Rule 36, Section IV of the Bar Council of India Rules, I declare that the information given on this website is true. Abhinav Shrivastava, Advocate.';

export const disclaimer = [
  'The rules of the Bar Council of India do not permit advocates to solicit work or to advertise. This website is meant only to provide general information about Mr. Abhinav Shrivastava and his practice.',
  'By entering this website you acknowledge that you are seeking this information of your own accord, and that there has been no solicitation, invitation or inducement of any kind from Mr. Shrivastava or anyone on his behalf.',
  'Nothing on this website is legal advice, and using it does not create a lawyer-client relationship. Mr. Shrivastava is not liable for any action taken on the basis of the material here; please seek independent legal advice on your own matter.',
  'The contents of this website are the intellectual property of Mr. Abhinav Shrivastava.',
];
