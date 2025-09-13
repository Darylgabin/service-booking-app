const immigrationData = [
  {
    key: 'canada',
    name: 'Canada',
    description: 'Express Entry, Study & Work permits, Provincial Nominee Programs.',
    services: [
      { id: 'can-1', title: 'Express Entry Consultation', price: 50000, duration: '60 min', desc: 'Profile review and eligibility analysis.' },
      { id: 'can-2', title: 'Study Permit Assistance', price: 35000, duration: 'N/A', desc: 'Document checklist and application coaching.' }
    ]
  },
  {
    key: 'russia',
    name: 'Russia',
    description: 'Student visas, work permits, immigration processes.',
    services: [
      { id: 'rus-1', title: 'Student Visa Guidance', price: 30000, duration: 'N/A', desc: 'Requirements and paperwork review.' }
    ]
  },
  {
    key: 'germany',
    name: 'Germany',
    description: 'Student visa, EU Blue Card, work visas.',
    services: [
      { id: 'ger-1', title: 'EU Blue Card Guidance', price: 45000, duration: '60 min', desc: 'Eligibility and docs preparation.' }
    ]
  },
  {
    key: 'schengen',
    name: 'Schengen Zone',
    description: 'Short-stay visas, tourist/business visa guidance.',
    services: [
      { id: 'sch-1', title: 'Short-Stay Schengen Visa', price: 20000, duration: 'N/A', desc: 'Checklist and procedure overview.' }
    ]
  },
  {
    key: 'china',
    name: 'China',
    description: 'Study, work or business visas.',
    services: [
      { id: 'chn-1', title: 'Work Visa (Z) Guidance', price: 40000, duration: 'N/A', desc: 'Document prep and steps.' }
    ]
  },
];

export default immigrationData;
