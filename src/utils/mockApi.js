// ─────────────────────────────────────────────────────────────────────────────
// MOCK HOSPITAL DATA  (25 patients, 5 per page → 5 pages)
// ─────────────────────────────────────────────────────────────────────────────
const PATIENTS_PER_PAGE = 5;

const MOCK_PATIENTS = [
  { id: 1,  name: 'Arjun Sharma',    age: 52, disease: 'Type 2 Diabetes',         doctorAssigned: 'Dr. Priya Menon',   status: 'Admitted',   bloodGroup: 'B+',  ward: 'Ward A', admittedOn: '12 Jan 2025', phone: '+91 9000000001', address: '11, MG Road, Chennai' },
  { id: 2,  name: 'Priya Patel',     age: 34, disease: 'Hypertension',             doctorAssigned: 'Dr. Suresh Nair',   status: 'Outpatient', bloodGroup: 'A+',  ward: 'Ward B', admittedOn: '18 Jan 2025', phone: '+91 9000000002', address: '22, Anna Nagar, Chennai' },
  { id: 3,  name: 'Ravi Kumar',      age: 45, disease: 'Acute Bronchitis',         doctorAssigned: 'Dr. Anita Rao',     status: 'Stable',     bloodGroup: 'O+',  ward: 'Ward C', admittedOn: '02 Feb 2025', phone: '+91 9000000003', address: '33, T Nagar, Chennai' },
  { id: 4,  name: 'Sunita Singh',    age: 61, disease: 'Coronary Artery Disease',  doctorAssigned: 'Dr. Vikram Singh',  status: 'Critical',   bloodGroup: 'AB+', ward: 'Ward D', admittedOn: '05 Feb 2025', phone: '+91 9000000004', address: '44, Mylapore, Chennai' },
  { id: 5,  name: 'Mohammed Ali',    age: 29, disease: 'Viral Fever',              doctorAssigned: 'Dr. Kavitha Devi',  status: 'Discharged', bloodGroup: 'B-',  ward: 'Ward E', admittedOn: '10 Feb 2025', phone: '+91 9000000005', address: '55, Adyar, Chennai' },
  { id: 6,  name: 'Lakshmi Nair',    age: 48, disease: 'Thyroid Disorder',         doctorAssigned: 'Dr. Priya Menon',   status: 'Outpatient', bloodGroup: 'A-',  ward: 'Ward A', admittedOn: '14 Feb 2025', phone: '+91 9000000006', address: '66, Velachery, Chennai' },
  { id: 7,  name: 'Vikram Rao',      age: 55, disease: 'Kidney Stone',             doctorAssigned: 'Dr. Suresh Nair',   status: 'Admitted',   bloodGroup: 'O-',  ward: 'Ward B', admittedOn: '20 Feb 2025', phone: '+91 9000000007', address: '77, OMR, Chennai' },
  { id: 8,  name: 'Ananya Iyer',     age: 27, disease: 'Dengue Fever',             doctorAssigned: 'Dr. Anita Rao',     status: 'Stable',     bloodGroup: 'B+',  ward: 'Ward C', admittedOn: '25 Feb 2025', phone: '+91 9000000008', address: '88, Porur, Chennai' },
  { id: 9,  name: 'Rahul Gupta',     age: 38, disease: 'Asthma',                   doctorAssigned: 'Dr. Vikram Singh',  status: 'Outpatient', bloodGroup: 'A+',  ward: 'Ward D', admittedOn: '01 Mar 2025', phone: '+91 9000000009', address: '99, Guindy, Chennai' },
  { id: 10, name: 'Meera Krishnan',  age: 43, disease: 'Anaemia',                  doctorAssigned: 'Dr. Kavitha Devi',  status: 'Admitted',   bloodGroup: 'AB-', ward: 'Ward E', admittedOn: '05 Mar 2025', phone: '+91 9000000010', address: '10, Sholinganallur, Chennai' },
  { id: 11, name: 'Aditya Verma',    age: 31, disease: 'Migraine',                 doctorAssigned: 'Dr. Priya Menon',   status: 'Discharged', bloodGroup: 'O+',  ward: 'Ward A', admittedOn: '08 Mar 2025', phone: '+91 9000000011', address: '21, Perambur, Chennai' },
  { id: 12, name: 'Kavitha Reddy',   age: 57, disease: 'Arthritis',                doctorAssigned: 'Dr. Suresh Nair',   status: 'Outpatient', bloodGroup: 'B+',  ward: 'Ward B', admittedOn: '12 Mar 2025', phone: '+91 9000000012', address: '32, Ambattur, Chennai' },
  { id: 13, name: 'Sanjay Mehta',    age: 66, disease: 'Liver Cirrhosis',          doctorAssigned: 'Dr. Anita Rao',     status: 'Critical',   bloodGroup: 'A+',  ward: 'Ward C', admittedOn: '15 Mar 2025', phone: '+91 9000000013', address: '43, Avadi, Chennai' },
  { id: 14, name: 'Deepa Nair',      age: 24, disease: 'Gastritis',                doctorAssigned: 'Dr. Vikram Singh',  status: 'Stable',     bloodGroup: 'O+',  ward: 'Ward D', admittedOn: '18 Mar 2025', phone: '+91 9000000014', address: '54, Chromepet, Chennai' },
  { id: 15, name: 'Karthik Suresh',  age: 40, disease: 'Pneumonia',                doctorAssigned: 'Dr. Kavitha Devi',  status: 'Admitted',   bloodGroup: 'B-',  ward: 'Ward E', admittedOn: '22 Mar 2025', phone: '+91 9000000015', address: '65, Pallavaram, Chennai' },
  { id: 16, name: 'Pooja Joshi',     age: 33, disease: 'Chronic Back Pain',        doctorAssigned: 'Dr. Priya Menon',   status: 'Outpatient', bloodGroup: 'AB+', ward: 'Ward A', admittedOn: '25 Mar 2025', phone: '+91 9000000016', address: '76, Tambaram, Chennai' },
  { id: 17, name: 'Amit Tiwari',     age: 50, disease: 'Appendicitis',             doctorAssigned: 'Dr. Suresh Nair',   status: 'Discharged', bloodGroup: 'A-',  ward: 'Ward B', admittedOn: '28 Mar 2025', phone: '+91 9000000017', address: '87, Saidapet, Chennai' },
  { id: 18, name: 'Rekha Pillai',    age: 37, disease: 'Urinary Tract Infection',  doctorAssigned: 'Dr. Anita Rao',     status: 'Stable',     bloodGroup: 'O-',  ward: 'Ward C', admittedOn: '01 Apr 2025', phone: '+91 9000000018', address: '98, Ashok Nagar, Chennai' },
  { id: 19, name: 'Suresh Babu',     age: 62, disease: 'Malaria',                  doctorAssigned: 'Dr. Vikram Singh',  status: 'Admitted',   bloodGroup: 'B+',  ward: 'Ward D', admittedOn: '04 Apr 2025', phone: '+91 9000000019', address: '19, KK Nagar, Chennai' },
  { id: 20, name: 'Divya Menon',     age: 28, disease: 'Jaundice',                 doctorAssigned: 'Dr. Kavitha Devi',  status: 'Critical',   bloodGroup: 'A+',  ward: 'Ward E', admittedOn: '07 Apr 2025', phone: '+91 9000000020', address: '20, Kodambakkam, Chennai' },
  { id: 21, name: 'Rajesh Yadav',    age: 44, disease: 'Fracture – Right Femur',   doctorAssigned: 'Dr. Priya Menon',   status: 'Admitted',   bloodGroup: 'AB-', ward: 'Ward A', admittedOn: '10 Apr 2025', phone: '+91 9000000021', address: '31, Nungambakkam, Chennai' },
  { id: 22, name: 'Swati Agarwal',   age: 36, disease: 'Post-Surgical Recovery',   doctorAssigned: 'Dr. Suresh Nair',   status: 'Stable',     bloodGroup: 'O+',  ward: 'Ward B', admittedOn: '13 Apr 2025', phone: '+91 9000000022', address: '42, Egmore, Chennai' },
  { id: 23, name: 'Prakash Rao',     age: 53, disease: 'Chickenpox',               doctorAssigned: 'Dr. Anita Rao',     status: 'Outpatient', bloodGroup: 'B+',  ward: 'Ward C', admittedOn: '16 Apr 2025', phone: '+91 9000000023', address: '53, Chetpet, Chennai' },
  { id: 24, name: 'Neha Sharma',     age: 22, disease: 'Psoriasis',                doctorAssigned: 'Dr. Vikram Singh',  status: 'Outpatient', bloodGroup: 'A+',  ward: 'Ward D', admittedOn: '19 Apr 2025', phone: '+91 9000000024', address: '64, Kilpauk, Chennai' },
  { id: 25, name: 'Vinod Kumar',     age: 58, disease: 'Epilepsy',                 doctorAssigned: 'Dr. Kavitha Devi',  status: 'Admitted',   bloodGroup: 'O-',  ward: 'Ward E', admittedOn: '22 Apr 2025', phone: '+91 9000000025', address: '75, Royapettah, Chennai' },
];

const VITALS_POOL = [
  { bp: '118/76', pulse: '72 bpm', temperature: '37.0°C', spo2: '98%' },
  { bp: '145/92', pulse: '88 bpm', temperature: '38.2°C', spo2: '95%' },
  { bp: '132/84', pulse: '80 bpm', temperature: '37.8°C', spo2: '96%' },
  { bp: '110/70', pulse: '65 bpm', temperature: '36.8°C', spo2: '99%' },
  { bp: '155/98', pulse: '94 bpm', temperature: '39.1°C', spo2: '93%' },
];

const MEDS_POOL = [
  ['Metformin 500mg', 'Atorvastatin 20mg', 'Aspirin 75mg'],
  ['Amlodipine 5mg', 'Losartan 50mg'],
  ['Azithromycin 500mg', 'Paracetamol 650mg', 'Dolo 650mg'],
  ['Pantoprazole 40mg', 'Ondansetron 4mg'],
  ['Insulin Glargine 10U', 'Metformin 1000mg', 'Glipizide 5mg'],
];

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

// ─────────────────────────────────────────────────────────────────────────────
// MOCK API
// ─────────────────────────────────────────────────────────────────────────────
export const mockApi = {
  /**
   * Fetch paginated patients
   * Simulates 500–900ms network latency
   */
  fetchPatients: async (page = 1) => {
    await delay(500 + Math.random() * 400);
    const start = (page - 1) * PATIENTS_PER_PAGE;
    const patients = MOCK_PATIENTS.slice(start, start + PATIENTS_PER_PAGE);
    return { patients, total: MOCK_PATIENTS.length, page, perPage: PATIENTS_PER_PAGE };
  },

  /**
   * Fetch single patient details
   * Simulates 400–800ms network latency
   */
  fetchPatientDetails: async (id) => {
    await delay(400 + Math.random() * 400);
    const patient = MOCK_PATIENTS.find((p) => p.id === Number(id));
    if (!patient) throw new Error(`Patient #${id} not found`);
    const idx = (id - 1) % 5;
    return {
      ...patient,
      vitals: VITALS_POOL[idx],
      medications: MEDS_POOL[idx],
      notes:
        'Patient is responding well to current treatment protocol. ' +
        'Regular monitoring advised. Follow-up scheduled in 7 days. ' +
        'Blood panel results reviewed — within acceptable range.',
    };
  },

  /**
   * Register / submit a patient form
   * Simulates 700–1100ms latency + ~10% random failure for retry demo
   */
  registerPatient: async (formData) => {
    await delay(700 + Math.random() * 400);
    if (Math.random() < 0.1) throw new Error('Internal server error – please retry');
    return { success: true, id: Date.now(), ...formData };
  },
};
