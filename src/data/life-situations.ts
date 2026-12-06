import type { LocalizedString } from "@/types/service";

export interface LifeSituation {
  id: string;
  label: LocalizedString;
  description: LocalizedString;
  icon: string;
  serviceSlugs: string[];
}

export const LIFE_SITUATIONS: LifeSituation[] = [
  {
    id: "student",
    label: {
      en: "I'm a Student",
      kn: "ನಾನು ವಿದ್ಯಾರ್ಥಿ / ವಿದ್ಯಾರ್ಥಿನಿ",
    },
    description: {
      en: "Scholarships, govt hostels, student bus pass, RTE & certificates",
      kn: "ವಿದ್ಯಾರ್ಥಿವೇತನ, ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್, ಬಸ್ ಪಾಸ್, ಪ್ರಮಾಣಪತ್ರಗಳು ಮತ್ತು ಯುವ ನಿಧಿ",
    },
    icon: "GraduationCap",
    serviceSlugs: [
      "post-matric-scholarship-ssp",
      "pre-matric-scholarship-sc-st",
      "post-matric-hostel-admission-shp",
      "pre-matric-hostel-admission-shp",
      "vidyasiri-scholarship-karnataka",
      "raitha-vidya-nidhi-scholarship",
      "prize-money-scholarship-karnataka",
      "klwb-student-scholarship-karnataka",
      "rte-25-admission-karnataka",
      "kreis-morarji-desai-school-admission",
      "student-bus-pass-karnataka",
      "income-certificate",
      "caste-certificate",
      "shakti-scheme",
      "yuva-nidhi",
    ],
  },
  {
    id: "household",
    label: {
      en: "Household & Family Aid",
      kn: "ಕುಟುಂಬ ಮತ್ತು ಗೃಹ ನೆರವು",
    },
    description: {
      en: "Free electricity, ₹2,000 monthly aid & ration card grains",
      kn: "ಉಚಿತ ವಿದ್ಯುತ್, ₹2,000 ಮಾಸಿಕ ನೆರವು ಮತ್ತು ಅನ್ನ ಭಾಗ್ಯ ಪಡಿತರ",
    },
    icon: "Home",
    serviceSlugs: ["gruha-jyothi", "gruha-lakshmi", "anna-bhagya"],
  },
  {
    id: "senior-citizen",
    label: {
      en: "Senior Citizen Support",
      kn: "ಹಿರಿಯ ನಾಗರಿಕರ ಸೇವೆಗಳು",
    },
    description: {
      en: "Monthly pension, ₹5 lakh health cover & food security",
      kn: "ಮಾಸಿಕ ಪಿಂಚಣಿ, ₹5 ಲಕ್ಷ ಆರೋಗ್ಯ ವಿಮೆ ಮತ್ತು ಪಡಿತರ ಸೌಲಭ್ಯ",
    },
    icon: "HeartHandshake",
    serviceSlugs: [
      "sandhya-suraksha-pension",
      "ayushman-bharat-pmjay",
      "anna-bhagya",
    ],
  },
  {
    id: "property-land",
    label: {
      en: "Checking Land or Property",
      kn: "ಜಮೀನು / ಆಸ್ತಿ ದಾಖಲೆ",
    },
    description: {
      en: "Download Bhoomi RTC & rural e-Swathu Form 9 / 11B",
      kn: "ಭೂಮಿ ಪಹಣಿ (RTC) ಮತ್ತು ಗ್ರಾಮೀಣ ಇ-ಸ್ವತ್ತು ನಮೂನೆ 9 / 11B",
    },
    icon: "MapPin",
    serviceSlugs: ["bhoomi-rtc", "e-swathu-form-9-11b"],
  },
  {
    id: "driving-business",
    label: {
      en: "Driving & Small Business",
      kn: "ಚಾಲನಾ ಪರವಾನಗಿ ಮತ್ತು ವ್ಯಾಪಾರ",
    },
    description: {
      en: "Learner's & Permanent Driving Licence and BBMP Trade Licence",
      kn: "ಕಲಿಕಾ / ಕಾಯಂ ಚಾಲನಾ ಪರವಾನಗಿ ಮತ್ತು ಬಿಬಿಎಂಪಿ ವ್ಯಾಪಾರ ಪರವಾನಗಿ",
    },
    icon: "Car",
    serviceSlugs: ["driving-licence-karnataka", "trade-licence-bbmp"],
  },
];

export function getLifeSituationById(id: string): LifeSituation | undefined {
  return LIFE_SITUATIONS.find((s) => s.id === id);
}
