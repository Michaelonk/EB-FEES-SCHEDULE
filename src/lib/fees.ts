export type Cohort = "old" | "new";

export type ClassId =
  | "playgroup"
  | "pre-nursery"
  | "nursery-1"
  | "nursery-2"
  | "primary-1"
  | "primary-2-3"
  | "primary-1-3"
  | "primary-4"
  | "primary-5-6"
  | "jss-1"
  | "jss-2"
  | "jss-3";

export type FeeKey =
  | "form"
  | "tuition"
  | "books"
  | "uniform"
  | "devLevy"
  | "lesson"
  | "coding"
  | "pta";

export type FeeRow = {
  key: FeeKey;
  label: string;
  note?: string;
};

export type ClassFees = {
  id: ClassId;
  label: string;
  combined: boolean;
  order: number;
  form: number;
  tuition: number;
  books: number;
  uniform: number;
  devLevy: number;
  lesson: number;
  coding: number;
  pta: number;
};

export const CLASS_ORDER: Record<ClassId, number> = {
  playgroup: 0,
  "pre-nursery": 1,
  "nursery-1": 2,
  "nursery-2": 3,
  "primary-1": 4,
  "primary-1-3": 4,
  "primary-2-3": 5,
  "primary-4": 6,
  "primary-5-6": 7,
  "jss-1": 8,
  "jss-2": 9,
  "jss-3": 10,
};

export const FEE_ROWS_OLD: FeeRow[] = [
  { key: "tuition", label: "Tuition" },
  { key: "books", label: "Books" },
  { key: "uniform", label: "Uniform" },
  { key: "lesson", label: "Lesson" },
  { key: "coding", label: "Coding & Robotics" },
  { key: "pta", label: "PTA Levy" },
];

export const FEE_ROWS_NEW: FeeRow[] = [
  { key: "form", label: "Form" },
  { key: "tuition", label: "Tuition" },
  { key: "books", label: "Books" },
  { key: "uniform", label: "Uniform" },
  { key: "devLevy", label: "Development levy", note: "Payable once" },
  { key: "lesson", label: "Lesson" },
  { key: "coding", label: "Coding & Robotics" },
  { key: "pta", label: "PTA Levy" },
];

export function feeRowsFor(cohort: Cohort): FeeRow[] {
  return cohort === "new" ? FEE_ROWS_NEW : FEE_ROWS_OLD;
}

function makeClass(
  id: ClassId,
  label: string,
  combined: boolean,
  fees: Partial<Omit<ClassFees, "id" | "label" | "combined" | "order">> & {
    tuition: number;
    books: number;
    pta: number;
  },
): ClassFees {
  return {
    id,
    label,
    combined,
    order: CLASS_ORDER[id],
    form: 0,
    uniform: 0,
    devLevy: 0,
    lesson: 0,
    coding: 0,
    ...fees,
  };
}

export const SCHEDULES: Record<Cohort, ClassFees[]> = {
  old: [
    makeClass("playgroup", "Playgroup", false, {
      tuition: 80_000,
      books: 24_000,
      pta: 5_000,
    }),
    makeClass("pre-nursery", "Pre-Nursery", false, {
      tuition: 86_500,
      books: 29_000,
      pta: 5_000,
    }),
    makeClass("nursery-1", "Nursery 1", false, {
      tuition: 89_500,
      books: 31_000,
      pta: 5_000,
    }),
    makeClass("nursery-2", "Nursery 2", false, {
      tuition: 92_500,
      books: 33_000,
      pta: 5_000,
    }),
    makeClass("primary-1", "Primary 1", false, {
      tuition: 99_500,
      books: 44_000,
      uniform: 15_000,
      coding: 8_000,
      pta: 5_000,
    }),
    makeClass("primary-2-3", "Primary 2–3", true, {
      tuition: 99_500,
      books: 44_000,
      coding: 8_000,
      pta: 5_000,
    }),
    makeClass("primary-4", "Primary 4", false, {
      tuition: 103_500,
      books: 47_000,
      coding: 8_000,
      pta: 5_000,
    }),
    makeClass("primary-5-6", "Primary 5–6", true, {
      tuition: 105_500,
      books: 49_000,
      lesson: 10_000,
      coding: 8_000,
      pta: 5_000,
    }),
    makeClass("jss-1", "JSS 1", false, {
      tuition: 120_500,
      books: 56_500,
      coding: 8_000,
      pta: 5_000,
    }),
    makeClass("jss-2", "JSS 2", false, {
      tuition: 121_500,
      books: 57_500,
      coding: 8_000,
      pta: 5_000,
    }),
    makeClass("jss-3", "JSS 3", false, {
      tuition: 123_500,
      books: 59_500,
      lesson: 10_000,
      coding: 8_000,
      pta: 5_000,
    }),
  ],
  new: [
    makeClass("playgroup", "Playgroup", false, {
      form: 5_000,
      tuition: 80_000,
      books: 24_000,
      uniform: 35_000,
      devLevy: 10_000,
      pta: 5_000,
    }),
    makeClass("pre-nursery", "Pre-Nursery", false, {
      form: 5_000,
      tuition: 86_500,
      books: 29_000,
      uniform: 35_000,
      devLevy: 10_000,
      pta: 5_000,
    }),
    makeClass("nursery-1", "Nursery 1", false, {
      form: 5_000,
      tuition: 89_500,
      books: 31_000,
      uniform: 35_000,
      devLevy: 10_000,
      pta: 5_000,
    }),
    makeClass("nursery-2", "Nursery 2", false, {
      form: 5_000,
      tuition: 92_500,
      books: 33_000,
      uniform: 35_000,
      devLevy: 10_000,
      pta: 5_000,
    }),
    makeClass("primary-1-3", "Primary 1–3", true, {
      form: 5_000,
      tuition: 99_500,
      books: 44_000,
      uniform: 37_000,
      devLevy: 10_000,
      coding: 8_000,
      pta: 5_000,
    }),
    makeClass("primary-4", "Primary 4", false, {
      form: 5_000,
      tuition: 103_500,
      books: 47_000,
      uniform: 37_000,
      devLevy: 10_000,
      coding: 8_000,
      pta: 5_000,
    }),
    makeClass("primary-5-6", "Primary 5–6", true, {
      form: 5_000,
      tuition: 105_500,
      books: 49_000,
      uniform: 37_000,
      devLevy: 10_000,
      lesson: 10_000,
      coding: 8_000,
      pta: 5_000,
    }),
    makeClass("jss-1", "JSS 1", false, {
      form: 5_000,
      tuition: 120_500,
      books: 56_500,
      uniform: 49_000,
      devLevy: 10_000,
      coding: 8_000,
      pta: 5_000,
    }),
    makeClass("jss-2", "JSS 2", false, {
      form: 5_000,
      tuition: 121_500,
      books: 57_500,
      uniform: 49_000,
      devLevy: 10_000,
      coding: 8_000,
      pta: 5_000,
    }),
    makeClass("jss-3", "JSS 3", false, {
      form: 5_000,
      tuition: 123_500,
      books: 59_500,
      uniform: 49_000,
      devLevy: 10_000,
      lesson: 10_000,
      coding: 8_000,
      pta: 5_000,
    }),
  ],
};

export function classesFor(cohort: Cohort): ClassFees[] {
  return SCHEDULES[cohort];
}

export function classExists(cohort: Cohort, classId: ClassId): boolean {
  return SCHEDULES[cohort].some((c) => c.id === classId);
}

export function remapClass(cohort: Cohort, classId: ClassId): ClassId {
  if (classExists(cohort, classId)) return classId;
  if (cohort === "new" && (classId === "primary-1" || classId === "primary-2-3")) {
    return "primary-1-3";
  }
  if (cohort === "old" && classId === "primary-1-3") return "primary-1";
  return SCHEDULES[cohort][0]!.id;
}

export function getClass(cohort: Cohort, classId: ClassId): ClassFees {
  const id = remapClass(cohort, classId);
  return SCHEDULES[cohort].find((c) => c.id === id)!;
}

export const SESSION = "First Term 2026/2027";
export const SCHOOL = "Eaglebreed School";
export const MOTTO = "Education for Innovation";

export const COHORT_META: Record<
  Cohort,
  { label: string; blurb: string; tableNote: string }
> = {
  old: {
    label: "Old pupils",
    blurb:
      "Primary 5–6 is billed as one band, the same way Primary 2–3 is grouped. JSS 1–3 are billed individually.",
    tableNote: "First term · returning pupils · amounts in naira",
  },
  new: {
    label: "New pupils",
    blurb:
      "Primary 5–6 is billed as one band, like Primary 1–3. JSS 1–3 are billed individually. Form and a one-time development levy apply to new enrolments.",
    tableNote: "First term · new pupils · amounts in naira",
  },
};

export type BankAccount = {
  id: string;
  bank: string;
  number: string;
  purpose: "fees" | "pta";
};

export const ACCOUNTS: BankAccount[] = [
  { id: "jaiz", bank: "Jaiz Bank", number: "0023051249", purpose: "fees" },
  { id: "zenith", bank: "Zenith Bank", number: "1014495381", purpose: "fees" },
  { id: "fidelity", bank: "Fidelity Bank", number: "4011328600", purpose: "fees" },
  { id: "fcmb", bank: "FCMB", number: "6165032019", purpose: "pta" },
];

export const ACCOUNT_NAME = "EAGLEBREED SCHOOL";

export function feeAmount(cls: ClassFees, key: FeeKey): number {
  return cls[key];
}

export function schoolFeesTotal(cls: ClassFees): number {
  return (
    cls.form +
    cls.tuition +
    cls.books +
    cls.uniform +
    cls.devLevy +
    cls.lesson +
    cls.coding
  );
}

export function classGrandTotal(cls: ClassFees): number {
  return schoolFeesTotal(cls) + cls.pta;
}

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 2,
  }).format(amount);
}

export type Pupil = {
  id: string;
  name: string;
  classId: ClassId;
  cohort: Cohort;
};

export type LineItem = {
  key: FeeKey | "discount";
  label: string;
  amount: number;
};

export type PupilBill = {
  pupil: Pupil;
  cls: ClassFees;
  isLastChild: boolean;
  discountRate: number;
  discount: number;
  tuitionAfterDiscount: number;
  schoolFees: number;
  pta: number;
  total: number;
  lines: LineItem[];
};

export type FamilyInvoice = {
  pupils: PupilBill[];
  discountRate: number;
  lastChildId: string | null;
  schoolFees: number;
  discount: number;
  pta: number;
  grandTotal: number;
};

export function siblingDiscountRate(count: number): number {
  if (count > 3) return 0.15;
  if (count === 3) return 0.1;
  return 0;
}

export function lastChildId(pupils: Pupil[]): string | null {
  if (pupils.length === 0) return null;
  let best = pupils[0]!;
  for (const p of pupils.slice(1)) {
    const a = CLASS_ORDER[p.classId];
    const b = CLASS_ORDER[best.classId];
    if (a <= b) best = p;
  }
  return best.id;
}

export function computeInvoice(pupils: Pupil[]): FamilyInvoice {
  const rate = siblingDiscountRate(pupils.length);
  const lastId = rate > 0 ? lastChildId(pupils) : null;

  const bills: PupilBill[] = pupils.map((pupil) => {
    const cls = getClass(pupil.cohort, pupil.classId);
    const isLastChild = lastId === pupil.id;
    const discount = isLastChild ? Math.round(cls.tuition * rate * 100) / 100 : 0;
    const tuitionAfterDiscount = cls.tuition - discount;
    const schoolFees =
      cls.form +
      tuitionAfterDiscount +
      cls.books +
      cls.uniform +
      cls.devLevy +
      cls.lesson +
      cls.coding;
    const lines: LineItem[] = feeRowsFor(pupil.cohort)
      .filter((row) => cls[row.key] > 0)
      .map((row) => ({
        key: row.key,
        label: row.note ? `${row.label} (${row.note.toLowerCase()})` : row.label,
        amount: cls[row.key],
      }));
    if (discount > 0) {
      lines.push({
        key: "discount",
        label: `Sibling discount (${Math.round(rate * 100)}% tuition)`,
        amount: -discount,
      });
    }
    return {
      pupil,
      cls,
      isLastChild,
      discountRate: isLastChild ? rate : 0,
      discount,
      tuitionAfterDiscount,
      schoolFees,
      pta: cls.pta,
      total: schoolFees + cls.pta,
      lines,
    };
  });

  return {
    pupils: bills,
    discountRate: rate,
    lastChildId: lastId,
    schoolFees: bills.reduce((s, b) => s + b.schoolFees, 0),
    discount: bills.reduce((s, b) => s + b.discount, 0),
    pta: bills.reduce((s, b) => s + b.pta, 0),
    grandTotal: bills.reduce((s, b) => s + b.total, 0),
  };
}

export function newPupilId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `p-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export type SchoolClub = {
  id: string;
  label: string;
  amount: number;
};

export const CLUBS: SchoolClub[] = [
  { id: "readers", label: "Readers", amount: 8_000 },
  { id: "scrabble", label: "Scrabble", amount: 8_000 },
  { id: "french", label: "French", amount: 8_000 },
  { id: "home-makers", label: "Home Makers", amount: 10_000 },
  { id: "chess", label: "Chess", amount: 10_000 },
  { id: "football", label: "Football", amount: 10_000 },
  { id: "stem", label: "STEM", amount: 10_000 },
  { id: "taekwondo", label: "Taekwondo", amount: 12_000 },
  { id: "ballet", label: "Ballet", amount: 10_000 },
  { id: "elocution", label: "Elocution", amount: 10_000 },
  { id: "graphics-animation", label: "Graphics & Animation", amount: 12_000 },
];

export const CLUBS_MAX_PER_PUPIL = 2;

/** Clubs are paid to either of these two accounts only — not Jaiz, not FCMB. */
export const CLUB_ACCOUNT_IDS: ReadonlyArray<BankAccount["id"]> = [
  "zenith",
  "fidelity",
];
