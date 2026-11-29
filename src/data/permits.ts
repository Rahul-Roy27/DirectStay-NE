import type { StatePermitGuide, StayState } from '../types/stay';

export const STATE_PERMIT_GUIDES: Record<StayState, StatePermitGuide> = {
  Nagaland: {
    state: 'Nagaland',
    permitName: 'Inner Line Permit (ILP)',
    authority: 'Government of Nagaland — Home Department',
    validitySummary: 'Mandatory for all non-Naga Indian citizens; valid up to 15–30 days for tourism.',
    items: [
      {
        id: 'ng-ilp-portal',
        label: 'Apply online via ilp.nagaland.gov.in (or Dimapur/Kohima gate desk)',
        required: true,
        note: 'Upload Aadhaar/Voter ID and 1 passport photo; digital approval usually arrives in 1–24 hours.',
      },
      {
        id: 'ng-id-original',
        label: 'Carry original government photo ID matching your ILP application',
        required: true,
        note: 'Checked at Khuzama, Zubza, and Dimapur railway/airport checkpoints.',
      },
      {
        id: 'ng-host-letter',
        label: 'Save DirectStay booking confirmation as local accommodation proof',
        required: true,
        note: 'Your Digital Guest Pass lists host address and phone for ILP guarantor verification.',
      },
      {
        id: 'ng-foreign-pap',
        label: 'Foreign nationals: register at nearest Police Station / FRRO within 24 hours',
        required: false,
        note: 'PAP requirement relaxed, but Form C / FRRO reporting by the hotel remains mandatory.',
      },
    ],
  },
  Sikkim: {
    state: 'Sikkim',
    permitName: 'Nathula / North Sikkim Protected Area Permit (PAP)',
    authority: 'Sikkim Tourism & Police Checkposts',
    validitySummary: 'Indian citizens need zero permit for Gangtok/Pelling, but mandatory PAP for Tsomgo, Nathula, Lachung & Lachen.',
    items: [
      {
        id: 'sk-photos',
        label: 'Pack 4 physical passport-size photographs per traveler',
        required: true,
        note: 'Required for Nathula Pass and North Sikkim (Lachung/Yumthang) police permits.',
      },
      {
        id: 'sk-id-copies',
        label: 'Carry original Voter ID, Passport, or Driving License (PAN card is NOT accepted)',
        required: true,
        note: 'Aadhaar is accepted at Mangan for Indian adults, while children need birth certificate/school ID.',
      },
      {
        id: 'sk-48h-whatsapp',
        label: 'Send ID scans on WhatsApp to your host 48 hours prior for Lachung/Nathula',
        required: true,
        note: 'Permits are issued only through registered Sikkim tour/lodge operators a day prior.',
      },
      {
        id: 'sk-rap-foreign',
        label: 'Foreign nationals: obtain Restricted Area Permit (RAP) at Rangpo/Melli/Bagdogra',
        required: false,
        note: 'Issued free with passport + valid Indian visa; Nathula remains restricted to Indian citizens.',
      },
    ],
  },
  Meghalaya: {
    state: 'Meghalaya',
    permitName: 'Meghalaya Travel Prep & Eco-Trail Readiness',
    authority: 'Meghalaya Tourism Registration Desk',
    validitySummary: 'No ILP required for domestic tourists; mandatory tourist registration & cash readiness in rural Khasi/Jaintia hills.',
    items: [
      {
        id: 'ml-tourism-app',
        label: 'Keep Aadhaar/Passport accessible for Jorabat/Byrnihat entry check & hotel check-in',
        required: true,
        note: 'Quick digital verification at state entry points and Shillong stays.',
      },
      {
        id: 'ml-offline-cash',
        label: 'Carry ₹2,000–₹3,000 cash for Nongriat, Mawlynnong & Laitlum parking/entry fees',
        required: true,
        note: 'UPI can drop in deep canyon valleys around Cherrapunji and Dawki.',
      },
      {
        id: 'ml-rain-shell',
        label: 'Pack waterproof outer shell and grippy footwear for wet limestone trails',
        required: false,
        note: 'Double Decker root bridge steps stay slick year-round.',
      },
    ],
  },
  'Arunachal Pradesh': {
    state: 'Arunachal Pradesh',
    permitName: 'Arunachal Inner Line Permit (ILP) / PAP',
    authority: 'Government of Arunachal Pradesh (eILP)',
    validitySummary: 'Mandatory eILP for domestic travelers; Protected Area Permit (PAP) required for foreign guests.',
    items: [
      {
        id: 'ar-eilp',
        label: 'Generate eILP at arunachalilp.com at least 48 hours before crossing Bhalukpong/Hollongi',
        required: true,
        note: 'Select Tawang / Dirang / Ziro circuits accurately and carry two printed copies.',
      },
      {
        id: 'ar-id-original',
        label: 'Carry original photo ID + host booking voucher for border checkposts',
        required: true,
        note: 'Border officers scan QR codes on printed eILP slips.',
      },
      {
        id: 'ar-foreign-pap',
        label: 'Foreign nationals: apply for PAP (minimum 2-person group via registered operator)',
        required: false,
        note: 'Allow 5–7 working days prior to arrival in Guwahati.',
      },
    ],
  },
};
