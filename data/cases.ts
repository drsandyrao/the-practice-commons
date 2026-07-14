export type CaseStudy = {
  id: string;
  number: string;
  title: string;
  setting: string;
  themes: string[];
  difficulty: string;
  moment: string;
  people: string;
  context: string;
  known: string;
  tension: string;
  questions: string[];
  place: "home" | "school" | "garden" | "bus" | "centre" | "library";
  position: string;
};

// Only approved, de-identified teaching stories belong in this public file.
// Contributor contact information, consent records, and editorial notes must
// remain in the private review system.
export const cases: CaseStudy[] = [
  {
    id: "unopened-letters",
    number: "01",
    title: "The unopened letters",
    setting: "Home & community",
    themes: ["Housing", "Older adults", "Family"],
    difficulty: "Foundations",
    moment: "Mara has stopped opening the envelopes that collect beside the kettle. Her neighbour notices the lights are on later each night, but Mara still waves from the window each morning.",
    people: "Mara is 72 and has lived in the same apartment for 31 years. Her daughter lives two cities away. Dev, a neighbour in the building, brings groceries upstairs when the elevator is out.",
    context: "The building has recently changed ownership. Rent, medication costs, and the price of food have all increased. Mara values privacy and worries that accepting help could mean losing control over her home.",
    known: "We know the envelopes include notices from the landlord and a utility provider. We do not yet know Mara’s income, health, wishes, or understanding of the notices.",
    tension: "How can a worker respond to possible risk without treating Mara’s independence as a problem to be managed?",
    questions: ["What assumptions might you be making about Mara?", "Who should define what a good outcome looks like?", "What would you want to learn before suggesting a service?"],
    place: "home",
    position: "case-home",
  },
  {
    id: "between-two-homes",
    number: "02",
    title: "The space between two homes",
    setting: "School & family",
    themes: ["Youth", "Education", "Caregiving"],
    difficulty: "Developing",
    moment: "On Thursday mornings, Samira often arrives at school without her backpack. She is quick to laugh with friends and just as quick to leave when anyone asks about home.",
    people: "Samira is 14. She moves between her father’s apartment and her aunt’s home, where she helps care for two younger cousins. Both households are important to her.",
    context: "School staff describe attendance as the central concern. Samira describes exhaustion, crowded transit, and being the person everyone relies on. Her family has experienced repeated housing disruption.",
    known: "The school knows Samira’s attendance has changed. It does not know how care responsibilities are negotiated, what Samira wants shared, or which adults she trusts.",
    tension: "Supporting school participation may help Samira, but an attendance-only response could obscure the care, belonging, and structural pressures shaping her week.",
    questions: ["Whose definition of the problem is carrying the most weight?", "How might caregiving be both a strength and a source of strain?", "What would meaningful consent look like in work with the school and family?"],
    place: "school",
    position: "case-school",
  },
  {
    id: "last-shift",
    number: "03",
    title: "After the last shift",
    setting: "Work & settlement",
    themes: ["Employment", "Migration", "Well-being"],
    difficulty: "Advanced",
    moment: "Luis sits at the same bus stop after every night shift, even on the evenings when his route has already stopped running. It is the quietest part of his day.",
    people: "Luis is 38 and arrived in Canada eighteen months ago. He shares a basement apartment with two coworkers and sends money to family abroad. His supervisor calls him dependable.",
    context: "His work permit is tied to his employment. A recent injury has made lifting painful. Luis is unsure which services are confidential and fears that asking questions could affect his job or status.",
    known: "We know Luis has pain, limited sleep, and worries about work. We do not know the terms of his employment, his immigration advice, or what support his community already provides.",
    tension: "The worker must hold immediate well-being, labour conditions, immigration consequences, and Luis’s own priorities together without promising certainty.",
    questions: ["How does power shape what Luis may feel able to disclose?", "Which issues require specialized advice rather than social-work interpretation?", "How can a worker acknowledge structural harm while supporting immediate choices?"],
    place: "bus",
    position: "case-bus",
  },
  {
    id: "garden-key",
    number: "04",
    title: "Who keeps the garden key?",
    setting: "Neighbourhood organizing",
    themes: ["Community", "Disability", "Belonging"],
    difficulty: "Developing",
    moment: "The community garden is described as open to everyone. The gate, however, is narrow, the path is uneven, and only three people know where the key is kept.",
    people: "Nia wants to join the garden committee. She uses a mobility device and has spent years organizing accessible events. Long-time volunteers worry that changes will alter the garden’s character.",
    context: "The garden was created through unpaid neighbourhood labour. It sits on city land and receives a small annual grant. Decisions are informal and rarely written down.",
    known: "Everyone agrees the garden matters. People disagree about who belongs in decisions, what accessibility requires, and whether past contributions create ongoing authority.",
    tension: "A focus on interpersonal harmony could avoid the deeper questions of access, ownership, and whose labour is recognized.",
    questions: ["Where is power located in this apparently informal group?", "What is the difference between invitation and access?", "How might the process of change matter as much as the physical outcome?"],
    place: "garden",
    position: "case-garden",
  },
  {
    id: "waiting-room",
    number: "05",
    title: "A seat in the waiting room",
    setting: "Community services",
    themes: ["Care access", "Parenting", "Poverty"],
    difficulty: "Foundations",
    moment: "Amina has brought her toddler to three appointments this month. Each time, the appointment runs late and she leaves before her name is called.",
    people: "Amina is parenting alone while completing a college program. Her son is energetic and curious. The receptionist recognizes her and wants to help but is responsible for a crowded room.",
    context: "The service has no childcare, limited interpretation, and strict missed-appointment rules. Amina depends on a bus route that runs every forty minutes.",
    known: "The file records three incomplete appointments. It does not record the transit schedule, childcare gap, or how staff interactions have felt to Amina.",
    tension: "What appears administratively as non-attendance may be a mismatch between a service and the realities of the people it intends to serve.",
    questions: ["How does the record shape the story before a worker meets Amina?", "What could change at the individual, organizational, and policy levels?", "How would you begin without making Amina explain everything again?"],
    place: "centre",
    position: "case-centre",
  },
  {
    id: "quiet-corner",
    number: "06",
    title: "The quiet corner",
    setting: "Library & public space",
    themes: ["Mental health", "Public space", "Safety"],
    difficulty: "Advanced",
    moment: "For six weeks, Jordan has spent most afternoons in the back corner of the library. Some patrons complain about a large backpack blocking the aisle; others leave snacks beside the chair.",
    people: "Jordan is 26 and speaks warmly with one library worker. Security staff have been asked to enforce a new bag policy. No one has asked Jordan what the library makes possible.",
    context: "The branch is one of few warm public places nearby. Staff are navigating competing expectations around access, safety, quiet, and their own roles.",
    known: "We know Jordan relies on the space and that concerns have been raised. Housing status, health, safety, and preferences remain unknown.",
    tension: "There may be real safety and access needs in the room, but policy enforcement can reproduce exclusion when context is treated as irrelevant.",
    questions: ["Who is understood as a legitimate user of public space?", "What should happen before a policy-based response?", "How can staff boundaries and relational care coexist?"],
    place: "library",
    position: "case-library",
  },
];
