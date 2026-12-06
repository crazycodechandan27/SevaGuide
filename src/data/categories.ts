import type {
  CategoryGroupMeta,
  CategoryMeta,
  ServiceCategory,
} from "@/types/service";

export const CATEGORY_GROUPS: CategoryGroupMeta[] = [
  {
    id: "core-services",
    label: {
      en: "Core Citizen Services",
      kn: "ಪ್ರಮುಖ ನಾಗರಿಕ ಸೇವೆಗಳು",
    },
  },
  {
    id: "governance-revenue",
    label: {
      en: "Revenue, Rural & Urban Governance",
      kn: "ಕಂದಾಯ, ಗ್ರಾಮೀಣ ಮತ್ತು ನಗರ ಆಡಳಿತ",
    },
  },
  {
    id: "welfare-inclusion",
    label: {
      en: "Welfare, Health & Social Inclusion",
      kn: "ಕಲ್ಯಾಣ, ಆರೋಗ್ಯ ಮತ್ತು ಸಾಮಾಜಿಕ ಭದ್ರತೆ",
    },
  },
  {
    id: "infrastructure-environment",
    label: {
      en: "Infrastructure, Transport & Environment",
      kn: "ಮೂಲಸೌಕರ್ಯ, ಸಾರಿಗೆ ಮತ್ತು ಪರಿಸರ",
    },
  },
  {
    id: "economy-culture",
    label: {
      en: "Agriculture, Economy & Culture",
      kn: "ಕೃಷಿ, ಆರ್ಥಿಕತೆ ಮತ್ತು ಸಂಸ್ಕೃತಿ",
    },
  },
];

export const CATEGORIES: CategoryMeta[] = [
  // ── Existing 8 Core Categories (preserved) ──
  {
    id: "identity",
    slug: "identity",
    label: {
      en: "Identity & Documents",
      kn: "ಗುರುತು ಮತ್ತು ದಾಖಲೆಗಳು",
    },
    description: {
      en: "Aadhaar, voter ID, PAN card, passport and related documents",
      kn: "ಆಧಾರ್, ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿ, ಪಾನ್‌ಕಾರ್ಡ್, ಪಾಸ್‌ಪೋರ್ಟ್ ಹಾಗೂ ಸಂಬಂಧಿತ ದಾಖಲೆಗಳು",
    },
    icon: "IdCard",
    color: "blue",
    isFeatured: true,
    order: 1,
    group: "core-services",
    kind: "category",
  },
  {
    id: "land-revenue",
    slug: "land-revenue",
    label: {
      en: "Land & Revenue",
      kn: "ಭೂಮಿ ಮತ್ತು ಕಂದಾಯ",
    },
    description: {
      en: "Land records, property registration, mutation and RTC",
      kn: "ಪಹಣಿ (RTC), ಭೂ ದಾಖಲೆಗಳು, ಆಸ್ತಿ ನೋಂದಣಿ ಹಾಗೂ ಖಾತಾ ಬದಲಾವಣೆ",
    },
    icon: "MapPin",
    color: "amber",
    isFeatured: true,
    order: 2,
    group: "governance-revenue",
    kind: "category",
  },
  {
    id: "social-welfare",
    slug: "social-welfare",
    label: {
      en: "Social Welfare",
      kn: "ಸಮಾಜ ಕಲ್ಯಾಣ",
    },
    description: {
      en: "Pensions, scholarships, disability benefits and welfare schemes",
      kn: "ಮಾಸಾಶನ, ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು, ಅಂಗವಿಕಲರ ಸವಲತ್ತು ಹಾಗೂ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು",
    },
    icon: "HeartHandshake",
    color: "rose",
    isFeatured: true,
    order: 3,
    group: "welfare-inclusion",
    kind: "category",
  },
  {
    id: "education",
    slug: "education",
    label: {
      en: "Education",
      kn: "ಶಿಕ್ಷಣ",
    },
    description: {
      en: "Pre & Post-Matric scholarships, government hostels, RTE admissions, student bus pass & incentives",
      kn: "ಮೆಟ್ರಿಕ್ ಪೂರ್ವ ಮತ್ತು ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ, ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್‌ಗಳು, RTE ಪ್ರವೇಶ, ವಿದ್ಯಾರ್ಥಿ ಬಸ್ ಪಾಸ್ ಮತ್ತು ಪ್ರೋತ್ಸಾಹಧನ",
    },
    icon: "GraduationCap",
    color: "violet",
    isFeatured: true,
    order: 4,
    group: "core-services",
    kind: "category",
  },
  {
    id: "health",
    slug: "health",
    label: {
      en: "Health",
      kn: "ಆರೋಗ್ಯ",
    },
    description: {
      en: "Health insurance, medical certificates and hospital services",
      kn: "ಆರೋಗ್ಯ ವಿಮೆ, ಚಿಕಿತ್ಸಾ ಸೌಲಭ್ಯಗಳು, ಆಸ್ಪತ್ರೆ ಸೇವೆಗಳು ಹಾಗೂ ಆರೋಗ್ಯ ಕಾರ್ಡ್",
    },
    icon: "Stethoscope",
    color: "green",
    isFeatured: true,
    order: 5,
    group: "welfare-inclusion",
    kind: "category",
  },
  {
    id: "agriculture",
    slug: "agriculture",
    label: {
      en: "Agriculture",
      kn: "ಕೃಷಿ ಸೇವೆಗಳು",
    },
    description: {
      en: "Farmer schemes, crop insurance, subsidies and Kisan services",
      kn: "ರೈತ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು, ಬೆಳೆ ವಿಮೆ, ಸಹಾಯಧನ ಹಾಗೂ ಕಿಸಾನ್ ಸೇವೆಗಳು",
    },
    icon: "Wheat",
    color: "lime",
    isFeatured: true,
    order: 6,
    group: "economy-culture",
    kind: "category",
  },
  {
    id: "business",
    slug: "business",
    label: {
      en: "Business & Trade",
      kn: "ವ್ಯಾಪಾರ ಮತ್ತು ವ್ಯವಹಾರ",
    },
    description: {
      en: "Trade licences, GST registration, MSME and business permits",
      kn: "ವ್ಯಾಪಾರ ಪರವಾನಗಿ, ಜಿಎಸ್‌ಟಿ ನೋಂದಣಿ, ಎಂಎಸ್‌ಎಂಇ ಹಾಗೂ ಉದ್ಯಮ ಅನುಮತಿಗಳು",
    },
    icon: "Briefcase",
    color: "orange",
    isFeatured: false,
    order: 9,
    group: "economy-culture",
    kind: "category",
  },
  {
    id: "utilities",
    slug: "utilities",
    label: {
      en: "Utilities",
      kn: "ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳು",
    },
    description: {
      en: "Water, electricity, gas connections and bill payments",
      kn: "ಕುಡಿಯುವ ನೀರು, ವಿದ್ಯುತ್ ಸಂಪರ್ಕ, ಅನಿಲ ಸಂಪರ್ಕ ಹಾಗೂ ಬಿಲ್ ಪಾವತಿ",
    },
    icon: "Zap",
    color: "cyan",
    isFeatured: false,
    order: 10,
    group: "infrastructure-environment",
    kind: "category",
  },

  // ── Expanded Karnataka Government Departments & Public-Service Areas ──
  {
    id: "revenue-department",
    slug: "revenue-department",
    label: {
      en: "Revenue Department",
      kn: "ಕಂದಾಯ ಇಲಾಖೆ",
    },
    description: {
      en: "Nadakacheri certificates, land conversion, survey and revenue administration",
      kn: "ನಾಡಕಚೇರಿ ಪ್ರಮಾಣಪತ್ರಗಳು, ಭೂ ಪರಿವರ್ತನೆ, ಸರ್ವೇ ಮತ್ತು ಕಂದಾಯ ಆಡಳಿತ ಸೇವೆಗಳು",
    },
    icon: "Landmark",
    color: "amber",
    isFeatured: true,
    order: 7,
    group: "governance-revenue",
    kind: "department",
    department: {
      en: "Revenue Department, Government of Karnataka",
      kn: "ಕಂದಾಯ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ",
    },
  },
  {
    id: "transport",
    slug: "transport",
    label: {
      en: "Transport Department",
      kn: "ಸಾರಿಗೆ ಇಲಾಖೆ",
    },
    description: {
      en: "Driving licences, vehicle registration (RC), permits and RTO services",
      kn: "ಚಾಲನಾ ಪರವಾನಗಿ (DL), ವಾಹನ ನೋಂದಣಿ (RC), ಪರ್ಮಿಟ್ ಮತ್ತು ಆರ್‌ಟಿಒ ಸೇವೆಗಳು",
    },
    icon: "Car",
    color: "indigo",
    isFeatured: true,
    order: 8,
    group: "infrastructure-environment",
    kind: "department",
    department: {
      en: "Transport Department, Government of Karnataka",
      kn: "ಸಾರಿಗೆ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ",
    },
  },
  {
    id: "rdpr",
    slug: "rdpr",
    label: {
      en: "Rural Development & Panchayat Raj (RDPR)",
      kn: "ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಮತ್ತು ಪಂಚಾಯತ್ ರಾಜ್ (RDPR)",
    },
    description: {
      en: "Gram Panchayat services, e-Swathu, MGNREGA and rural water supply",
      kn: "ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಸೇವೆಗಳು, ಇ-ಸ್ವತ್ತು, ನರೇಗಾ ಮತ್ತು ಗ್ರಾಮೀಣ ಕುಡಿಯುವ ನೀರು",
    },
    icon: "Trees",
    color: "emerald",
    isFeatured: false,
    order: 11,
    group: "governance-revenue",
    kind: "department",
    department: {
      en: "Rural Development and Panchayat Raj Department",
      kn: "ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಮತ್ತು ಪಂಚಾಯತ್ ರಾಜ್ ಇಲಾಖೆ",
    },
  },
  {
    id: "urban-development",
    slug: "urban-development",
    label: {
      en: "Urban Development & Municipal Services",
      kn: "ನಗರಾಭಿವೃದ್ಧಿ ಮತ್ತು ಪೌರಾಡಳಿತ ಸೇವೆಗಳು",
    },
    description: {
      en: "BBMP, city corporations, property tax, khata and building approvals",
      kn: "ಬಿಬಿಎಂಪಿ, ಮಹಾನಗರ ಪಾಲಿಕೆಗಳು, ಆಸ್ತಿ ತೆರಿಗೆ, ಖಾತಾ ಮತ್ತು ಕಟ್ಟಡ ಅನುಮತಿ",
    },
    icon: "Building2",
    color: "slate",
    isFeatured: false,
    order: 12,
    group: "governance-revenue",
    kind: "department",
    department: {
      en: "Urban Development Department, Karnataka",
      kn: "ನಗರಾಭಿವೃದ್ಧಿ ಇಲಾಖೆ, ಕರ್ನಾಟಕ",
    },
  },
  {
    id: "food-civil-supplies",
    slug: "food-civil-supplies",
    label: {
      en: "Food, Civil Supplies & Consumer Affairs",
      kn: "ಆಹಾರ, ನಾಗರಿಕ ಸರಬರಾಜು ಮತ್ತು ಗ್ರಾಹಕರ ವ್ಯವಹಾರ",
    },
    description: {
      en: "Ration cards (APL/BPL/Antyodaya), fair price shops and Anna Bhagya",
      kn: "ಪಡಿತರ ಚೀಟಿ (APL/BPL), ನ್ಯಾಯಬೆಲೆ ಅಂಗಡಿ ಮತ್ತು ಅನ್ನ ಭಾಗ್ಯ ಸೇವೆಗಳು",
    },
    icon: "ShoppingBasket",
    color: "amber",
    isFeatured: false,
    order: 13,
    group: "welfare-inclusion",
    kind: "department",
    department: {
      en: "Food, Civil Supplies & Consumer Affairs Department",
      kn: "ಆಹಾರ, ನಾಗರಿಕ ಸರಬರಾಜು ಮತ್ತು ಗ್ರಾಹಕರ ವ್ಯವಹಾರಗಳ ಇಲಾಖೆ",
    },
  },
  {
    id: "home-police",
    slug: "home-police",
    label: {
      en: "Home & Police Services",
      kn: "ಗೃಹ ಇಲಾಖೆ ಮತ್ತು ಪೊಲೀಸ್ ಸೇವೆಗಳು",
    },
    description: {
      en: "Police verification, FIR copy, lost document reports and citizen safety",
      kn: "ಪೊಲೀಸ್ ದೃಢೀಕರಣ, ಎಫ್‌ಐಆರ್ ಪ್ರತಿ, ಕಳೆದ ದಾಖಲೆ ವರದಿ ಮತ್ತು ನಾಗರಿಕ ಸುರಕ್ಷತೆ",
    },
    icon: "ShieldCheck",
    color: "slate",
    isFeatured: false,
    order: 14,
    group: "governance-revenue",
    kind: "department",
    department: {
      en: "Home Department & Karnataka State Police",
      kn: "ಗೃಹ ಇಲಾಖೆ ಮತ್ತು ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪೊಲೀಸ್",
    },
  },
  {
    id: "housing",
    slug: "housing",
    label: {
      en: "Housing Department",
      kn: "ವಸತಿ ಇಲಾಖೆ",
    },
    description: {
      en: "Ashraya, Basava Vasati, Dr. B.R. Ambedkar Nivas and housing subsidies",
      kn: "ಆಶ್ರಯ, ಬಸವ ವಸತಿ, ಡಾ. ಬಿ.ಆರ್. ಅಂಬೇಡ್ಕರ್ ನಿವಾಸ್ ಮತ್ತು ವಸತಿ ಸಹಾಯಧನ",
    },
    icon: "Home",
    color: "teal",
    isFeatured: false,
    order: 15,
    group: "welfare-inclusion",
    kind: "department",
    department: {
      en: "Housing Department / RGRHCL, Karnataka",
      kn: "ವಸತಿ ಇಲಾಖೆ / ರಾಜೀವ್ ಗಾಂಧಿ ವಸತಿ ನಿಗಮ",
    },
  },
  {
    id: "women-child",
    slug: "women-child",
    label: {
      en: "Women & Child Development",
      kn: "ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಅಭಿವೃದ್ಧಿ ಇಲಾಖೆ",
    },
    description: {
      en: "Gruha Lakshmi, Anganwadi services, maternity support and child welfare",
      kn: "ಗೃಹ ಲಕ್ಷ್ಮಿ, ಅಂಗನವಾಡಿ ಸೇವೆಗಳು, ಮಾತೃಪೂರ್ಣ ಮತ್ತು ಮಕ್ಕಳ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು",
    },
    icon: "Users",
    color: "rose",
    isFeatured: false,
    order: 16,
    group: "welfare-inclusion",
    kind: "department",
    department: {
      en: "Department of Women and Child Development",
      kn: "ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಅಭಿವೃದ್ಧಿ ಇಲಾಖೆ",
    },
  },
  {
    id: "labour",
    slug: "labour",
    label: {
      en: "Labour Department",
      kn: "ಕಾರ್ಮಿಕ ಇಲಾಖೆ",
    },
    description: {
      en: "Construction worker registration, e-Shram, labour cards and welfare boards",
      kn: "ಕಟ್ಟಡ ಕಾರ್ಮಿಕರ ನೋಂದಣಿ, ಇ-ಶ್ರಮ್, ಕಾರ್ಮಿಕ ಕಾರ್ಡ್ ಮತ್ತು ಕಲ್ಯಾಣ ಮಂಡಳಿ",
    },
    icon: "HardHat",
    color: "orange",
    isFeatured: false,
    order: 17,
    group: "welfare-inclusion",
    kind: "department",
    department: {
      en: "Department of Labour, Government of Karnataka",
      kn: "ಕಾರ್ಮಿಕ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ",
    },
  },
  {
    id: "animal-husbandry",
    slug: "animal-husbandry",
    label: {
      en: "Animal Husbandry & Fisheries",
      kn: "ಪಶುಪಾಲನೆ ಮತ್ತು ಮೀನುಗಾರಿಕೆ ಇಲಾಖೆ",
    },
    description: {
      en: "Livestock insurance, dairy subsidies, veterinary care and fisheries licences",
      kn: "ಪಶು ವಿಮೆ, ಹೈನುಗಾರಿಕೆ ಸಹಾಯಧನ, ಪಶು ವೈದ್ಯಕೀಯ ಸೇವೆ ಮತ್ತು ಮೀನುಗಾರಿಕೆ ಪರವಾನಗಿ",
    },
    icon: "Fish",
    color: "cyan",
    isFeatured: false,
    order: 18,
    group: "economy-culture",
    kind: "department",
    department: {
      en: "Animal Husbandry & Fisheries Departments, Karnataka",
      kn: "ಪಶುಪಾಲನೆ ಮತ್ತು ಮೀನುಗಾರಿಕೆ ಇಲಾಖೆಗಳು",
    },
  },
  {
    id: "forest-environment",
    slug: "forest-environment",
    label: {
      en: "Forest, Ecology & Environment",
      kn: "ಅರಣ್ಯ, ಪರಿಸರ ಮತ್ತು ಜೀವಿಶಾಸ್ತ್ರ ಇಲಾಖೆ",
    },
    description: {
      en: "Tree felling permissions, wildlife conflict compensation and eco-clearances",
      kn: "ಮರ ಕಡಿಯುವ ಅನುಮತಿ, ವನ್ಯಜೀವಿ ಹಾನಿ ಪರಿಹಾರ ಮತ್ತು ಪರಿಸರ ಅನುಮೋದನೆಗಳು",
    },
    icon: "Leaf",
    color: "green",
    isFeatured: false,
    order: 19,
    group: "infrastructure-environment",
    kind: "department",
    department: {
      en: "Department of Forest, Ecology and Environment",
      kn: "ಅರಣ್ಯ, ಪರಿಸರ ಮತ್ತು ಜೀವಿಶಾಸ್ತ್ರ ಇಲಾಖೆ",
    },
  },
  {
    id: "water-resources",
    slug: "water-resources",
    label: {
      en: "Water Resources & Irrigation",
      kn: "ಜಲಸಂಪನ್ಮೂಲ ಮತ್ತು ನೀರಾವರಿ ಇಲಾಖೆ",
    },
    description: {
      en: "Canal irrigation, borewell registration, tank restoration and water permits",
      kn: "ಕಾಲುವೆ ನೀರಾವರಿ, ಬೋರ್‌ವೆಲ್ ನೋಂದಣಿ, ಕೆರೆ ಅಭಿವೃದ್ಧಿ ಮತ್ತು ನೀರಿನ ಅನುಮತಿ",
    },
    icon: "Droplets",
    color: "blue",
    isFeatured: false,
    order: 20,
    group: "infrastructure-environment",
    kind: "department",
    department: {
      en: "Water Resources Department, Karnataka",
      kn: "ಜಲಸಂಪನ್ಮೂಲ ಇಲಾಖೆ, ಕರ್ನಾಟಕ",
    },
  },
  {
    id: "energy",
    slug: "energy",
    label: {
      en: "Energy Department",
      kn: "ಇಂಧನ ಇಲಾಖೆ",
    },
    description: {
      en: "Gruha Jyothi, BESCOM/HESCOM/MESCOM/GESCOM/CESC connections and solar subsidies",
      kn: "ಗೃಹ ಜ್ಯೋತಿ, ವಿದ್ಯುತ್ ಸರಬರಾಜು ಕಂಪನಿಗಳ ಸಂಪರ್ಕ ಮತ್ತು ಸೌರಶಕ್ತಿ ಸಹಾಯಧನ",
    },
    icon: "Lightbulb",
    color: "amber",
    isFeatured: false,
    order: 21,
    group: "infrastructure-environment",
    kind: "department",
    department: {
      en: "Energy Department, Government of Karnataka",
      kn: "ಇಂಧನ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ",
    },
  },
  {
    id: "public-works",
    slug: "public-works",
    label: {
      en: "Public Works Department (PWD)",
      kn: "ಲೋಕೋಪಯೋಗಿ ಇಲಾಖೆ (PWD)",
    },
    description: {
      en: "Contractor registration, state highway permits and public infrastructure works",
      kn: "ಗುತ್ತಿಗೆದಾರರ ನೋಂದಣಿ, ರಾಜ್ಯ ಹೆದ್ದಾರಿ ಅನುಮತಿ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಕಾಮಗಾರಿಗಳು",
    },
    icon: "Construction",
    color: "slate",
    isFeatured: false,
    order: 22,
    group: "infrastructure-environment",
    kind: "department",
    department: {
      en: "Public Works Department, Karnataka",
      kn: "ಲೋಕೋಪಯೋಗಿ ಇಲಾಖೆ, ಕರ್ನಾಟಕ",
    },
  },
  {
    id: "industries-commerce",
    slug: "industries-commerce",
    label: {
      en: "Industries, Commerce & Employment",
      kn: "ವಾಣಿಜ್ಯ, ಕೈಗಾರಿಕೆ ಮತ್ತು ಉದ್ಯೋಗ",
    },
    description: {
      en: "Udyog Mitra, MSME registration, skill training and Yuva Nidhi employment aid",
      kn: "ಉದ್ಯೋಗ ಮಿತ್ರ, ಎಂಎಸ್‌ಎಂಇ ನೋಂದಣಿ, ಕೌಶಲ್ಯ ತರಬೇತಿ ಮತ್ತು ಯುವ ನಿಧಿ ನೆರವು",
    },
    icon: "Factory",
    color: "indigo",
    isFeatured: false,
    order: 23,
    group: "economy-culture",
    kind: "category",
  },
  {
    id: "tourism-culture",
    slug: "tourism-culture",
    label: {
      en: "Tourism, Kannada & Culture",
      kn: "ಪ್ರವಾಸೋದ್ಯಮ, ಕನ್ನಡ ಮತ್ತು ಸಂಸ್ಕೃತಿ",
    },
    description: {
      en: "Artist pensions, cultural grants, heritage site passes and homestay registration",
      kn: "ಕಲಾವಿದರ ಮಾಸಾಶನ, ಸಾಂಸ್ಕೃತಿಕ ಅನುದಾನ ಮತ್ತು ಹೋಂಸ್ಟೇ ನೋಂದಣಿ",
    },
    icon: "Palette",
    color: "violet",
    isFeatured: false,
    order: 24,
    group: "economy-culture",
    kind: "category",
  },
];

export function getAllCategories(): CategoryMeta[] {
  return [...CATEGORIES].sort((a, b) => a.order - b.order);
}

export function getFeaturedCategories(): CategoryMeta[] {
  return CATEGORIES.filter((c) => c.isFeatured).sort((a, b) => a.order - b.order);
}

export function getCategoryById(id: ServiceCategory | string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function searchCategories(query: string): CategoryMeta[] {
  const q = query.toLowerCase().trim();
  const sorted = getAllCategories();
  if (!q) return sorted;

  return sorted.filter(
    (c) =>
      c.label.en.toLowerCase().includes(q) ||
      c.label.kn.toLowerCase().includes(q) ||
      c.description.en.toLowerCase().includes(q) ||
      c.description.kn.toLowerCase().includes(q) ||
      (c.department?.en.toLowerCase().includes(q) ?? false) ||
      (c.department?.kn.toLowerCase().includes(q) ?? false)
  );
}
