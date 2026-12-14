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

// The first four are the subject areas named on his earlier site. The seven after them were added at the
// studio's request from the practice areas of another site (Diligent Lawyers), with copy written for this one:
// he should confirm that he takes these matters. `img` is a photograph in public/images.
export const practice = [
  {
    slug: 'constitutional-law',
    title: 'Constitutional Law',
    img: 'preamble',
    pos: '50% 22%',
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
    img: 'criminal',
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
    img: 'corporate',
    short: 'Company and insolvency matters, contract disputes and statutory Appeals.',
    intro:
      'Commercial disputes are decided on documents and on time. This practice covers company and insolvency matters, contract disputes, and statutory Appeals from tribunals to the Supreme Court.',
    points: [
      ['Shareholder disputes', 'Disputes over oppression, mismanagement and control of a company.'],
      ['Company and insolvency matters', 'Petitions and Appeals under company and insolvency law.'],
      ['Contract disputes', 'Commercial Suits and claims arising from supply, construction and service contracts.'],
      ['Public sector undertakings', 'Representation of public sector companies in contractual and regulatory disputes.'],
      ['Statutory Appeals', 'Appeals to the Supreme Court from the orders of tribunals and regulators.'],
    ],
    laws: ['Companies Act, 2013', 'Insolvency and Bankruptcy Code, 2016', 'Indian Contract Act, 1872', 'Commercial Courts Act, 2015'],
  },
  {
    slug: 'civil-litigation',
    title: 'General Civil Litigation',
    img: 'civil',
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
  {
    slug: 'arbitration-dispute-resolution',
    title: 'Arbitration & Dispute Resolution',
    img: 'dispute',
    short: 'Arbitration, Mediation and the court proceedings that begin, support and follow them.',
    intro:
      'A judgment is not the only way to end a dispute. This practice covers Arbitration and Mediation, and the petitions that appoint a tribunal, protect a party while the reference is pending and test the award afterwards.',
    points: [
      ['Arbitration', 'Claims and defences before arbitral tribunals, from the notice of Arbitration to the award.'],
      ['Appointment of arbitrators', 'Petitions to the High Court and the Supreme Court when the parties cannot agree on a tribunal.'],
      ['Interim relief', 'Petitions to secure money, property or position while an Arbitration is pending.'],
      ['Challenge and enforcement of awards', 'Petitions to set aside an award, Appeals from such orders, and Execution.'],
      ['Mediation', 'Negotiated settlement, in court-referred and private Mediation.'],
    ],
    laws: ['Arbitration and Conciliation Act, 1996', 'Mediation Act, 2023', 'Commercial Courts Act, 2015'],
  },
  {
    slug: 'divorce-family',
    title: 'Divorce & Family',
    img: 'family',
    short: 'Divorce, Custody, Maintenance and Domestic Violence matters, and the Transfer Petitions they lead to.',
    intro:
      'A family case is argued in court and lived at home. This practice covers Divorce, Custody, Maintenance and Domestic Violence matters, and the Transfer Petitions and Appeals such cases often lead to in the Supreme Court.',
    points: [
      ['Divorce', 'Divorce by Mutual Consent, contested Divorce and Judicial Separation.'],
      ['Custody and Guardianship', 'Custody, visitation and Guardianship, decided on the welfare of the child.'],
      ['Maintenance and Alimony', 'Interim Maintenance, Maintenance and permanent Alimony.'],
      ['Domestic Violence', 'Protection, residence and monetary orders, and the defence of such proceedings.'],
      ['Transfer of matrimonial cases', 'Transfer Petitions before the Supreme Court to move a case from one State to another.'],
    ],
    laws: ['Hindu Marriage Act, 1955', 'Special Marriage Act, 1954', 'Guardians and Wards Act, 1890', 'Protection of Women from Domestic Violence Act, 2005'],
  },
  {
    slug: 'patents-trademarks',
    title: 'Patents & Trademarks',
    img: 'ipr',
    short: 'Protection and enforcement of Trademarks, Patents and Copyright.',
    intro:
      'A name, an invention or a piece of work is property only when it is protected and defended. This practice covers advice on Trademarks, Patents and Copyright, and the disputes over their infringement.',
    points: [
      ['Trademarks', 'Advice on registration, and replies to objections and oppositions.'],
      ['Patents', 'Advice on patent protection, and disputes over validity and infringement.'],
      ['Copyright', 'Protection and licensing of written, artistic and digital work.'],
      ['Infringement and passing off', 'Suits for Injunction and damages against the misuse of a mark or a work.'],
      ['Appeals', 'Appeals in intellectual property matters before the High Court and the Supreme Court.'],
    ],
    laws: ['Trade Marks Act, 1999', 'Patents Act, 1970', 'Copyright Act, 1957'],
  },
  {
    slug: 'cyber-law',
    title: 'Cyber Law',
    img: 'cyber',
    short: 'Online fraud, misuse of data and identity, and disputes arising from digital transactions.',
    intro:
      'Business and private life have moved online, and their disputes have followed. This practice covers online fraud, the misuse of data and identity, harmful online content and the proof of electronic records in court.',
    points: [
      ['Online fraud', 'Complaints and proceedings over financial fraud committed online.'],
      ['Data and privacy', 'Advice and remedies where personal or business data is misused.'],
      ['Online content', 'Defamation, impersonation and harassment on social media, and the removal of content.'],
      ['E-commerce disputes', 'Disputes between platforms, sellers and buyers.'],
      ['Electronic evidence', 'Proof and admissibility of electronic records in civil and criminal proceedings.'],
    ],
    laws: ['Information Technology Act, 2000', 'Digital Personal Data Protection Act, 2023', 'Bharatiya Sakshya Adhiniyam, 2023'],
  },
  {
    slug: 'taxation',
    title: 'Taxation',
    img: 'tax',
    short: 'Tax notices, assessments and Appeals in direct and indirect tax matters.',
    intro:
      'A tax notice sets a deadline and expects its answer in a particular form. This practice covers notices and assessments, tax Appeals on questions of law, and Writ Petitions against orders made without jurisdiction.',
    points: [
      ['Notices and assessments', 'Replies to notices and representation in assessment proceedings.'],
      ['Direct tax', 'Disputes over income tax, including reassessment and penalty.'],
      ['Goods and Services Tax', 'Disputes over demand, input tax credit, registration and refund.'],
      ['Tax Appeals', 'Appeals to the High Court and the Supreme Court on questions of law.'],
      ['Writ Petitions in tax matters', 'Challenges to notices and orders made without jurisdiction or in breach of natural justice.'],
    ],
    laws: ['Income-tax Act, 1961', 'Income-tax Act, 2025', 'Central Goods and Services Tax Act, 2017'],
  },
  {
    slug: 'real-estate-property',
    title: 'Real Estate & Property',
    img: 'property',
    short: 'Title, sale and lease of property, and disputes over ownership and possession.',
    intro:
      'Property is often a family’s largest asset and its longest dispute. This practice covers title, sale and lease, and Suits and Appeals over ownership, possession and Partition.',
    points: [
      ['Title', 'Examination of title before a purchase, a loan or a development.'],
      ['Sale and lease', 'Agreements to sell, sale deeds and leases, drafted and reviewed.'],
      ['Possession and Injunction', 'Suits to recover possession and to restrain interference.'],
      ['Partition', 'Division of jointly owned and ancestral property.'],
      ['Homebuyer and builder disputes', 'Claims against developers over delay, refund and possession.'],
    ],
    laws: ['Transfer of Property Act, 1882', 'Registration Act, 1908', 'Specific Relief Act, 1963', 'Real Estate (Regulation and Development) Act, 2016'],
  },
  {
    slug: 'employment-labour',
    title: 'Employment & Labour',
    img: 'employment',
    short: 'Employment contracts, termination, workplace disputes and Service Matters.',
    intro:
      'An employment dispute touches a livelihood on one side and a workplace on the other. This practice covers advice to employers and employees, Service Matters and labour disputes.',
    points: [
      ['Employment contracts', 'Appointment letters, restrictive covenants and workplace policies.'],
      ['Termination', 'Advice and proceedings over dismissal, retrenchment and unpaid dues.'],
      ['Workplace disputes', 'Disciplinary inquiries and complaints of harassment at the workplace.'],
      ['Service Matters', 'Disputes of government and public sector employees over appointment, promotion and pension.'],
      ['Labour law compliance', 'Advice to employers on wages, social security and industrial relations.'],
    ],
    laws: ['Industrial Relations Code, 2020', 'Code on Wages, 2019', 'Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013'],
  },
];

// Credit lines for the photographs (all from Wikimedia Commons).
export const credits = [
  'Supreme Court of India photograph by Subhashish Panigrahi, CC BY-SA 4.0, via Wikimedia Commons; cropped and toned, shared under the same licence.',
  'Preamble page of the Constitution of India (calligraphic edition): Constituent Assembly of India, via Wikimedia Commons.',
  'Criminal Law photograph by Patrick Hendry, CC BY-SA 4.0, via Wikimedia Commons; cropped and toned, shared under the same licence.',
  'Other photographs: public-domain (CC0) works via Wikimedia Commons.',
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
    'He began independent practice in 2011, at the age of 25, with no firm behind him, and has practised on his own ever since. In that time he has appeared in criminal, civil and commercial cases before the Supreme Court, which remains his principal court, and before the High Courts, District Courts and tribunals in Delhi.',
    'As an Advocate-on-Record he has briefed and worked alongside many Senior Advocates of the Supreme Court. In 2015 Bharat Heavy Electricals Limited, a Maharatna public sector company, nominated him as its counsel before the Supreme Court, the High Court at Delhi and the courts and tribunals of Delhi.',
    'In 2020 he was shortlisted for Advocate-on-Record of the Year at the BW Businessworld Global Legal Summit and Legal Leaders Awards.',
    'Law schools invite him to speak to their students, among them Amity Law School, Gurugram, and Vishwakarma University, Pune, and he has sat on the finals bench of a national moot court competition.',
  ],
};

export const glance = [
  ['Role', 'Advocate-on-Record, Supreme Court of India'],
  ['In practice', 'Since 2011'],
  ['Nominated counsel', 'Bharat Heavy Electricals Limited, 2015'],
  ['Practice', 'Independent, sole practitioner'],
  ['Based in', 'New Delhi'],
  ['Courts', 'Supreme Court of India, High Court, District Courts'],
];

// The profile's "Milestones" row. Every entry is a fact from his earlier site or from the event announcements.
export const milestones = [
  ['2011', 'Independent practice, at 25', 'He set up on his own in New Delhi in his first year at the Bar, and has stayed independent since.'],
  ['2015', 'Nominated counsel for a Maharatna company', 'Bharat Heavy Electricals Limited nominated him as its counsel before the Supreme Court, the High Court at Delhi and the courts of Delhi.'],
  ['2020', 'Shortlisted, Advocate-on-Record of the Year', 'At the BW Businessworld Global Legal Summit and Legal Leaders Awards.'],
  ['2020', 'Speaker and moot judge', 'Five talks and sessions for law schools in one year, and a seat on the finals bench of a national moot.'],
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
  [2011, 'Year he began independent practice, at the age of 25', false],
  [6, 'Jurisdictions of the Supreme Court covered by the practice', true],
  [6, 'Bar associations and councils of which he is a member', true],
  [14, 'Senior Advocates named in the profile whom he has briefed', true],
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

// Talks and events, read from the announcements published on his earlier site (public/images/event-N-lg.webp).
export const events = [
  ['14 May 2020', 'Career in Litigation: Need of the Hour for Upcoming Law Graduates', 'Webinar for Amity Law School, Amity University Haryana.'],
  ['24 June 2020', 'Public Interest Litigation', 'Webinar hosted by The Philomath.'],
  ['28 June 2020', 'Judge, finals bench', 'The Philomath 1st National Virtual Moot Competition 2020.'],
  ['July 2020', 'Emerging Legal Issues in an AI-Driven Bharat', 'Panelist, National Online Elocution and Article Writing Competition of Vishwakarma University and The Law Club.'],
  ['26 August 2020', 'Access to Court and Covid-19', 'Session at the five-day virtual colloquium of the School of Law, Graphic Era Hill University.'],
];
