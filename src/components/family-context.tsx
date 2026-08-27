import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  computeInvoice,
  newPupilId,
  remapClass,
  type ClassId,
  type Cohort,
  type FamilyInvoice,
  type Pupil,
} from "@/lib/fees";

const STORAGE_KEY = "eaglebreed-family-v2";

type FamilyContextValue = {
  cohort: Cohort;
  setCohort: (cohort: Cohort) => void;
  pupils: Pupil[];
  invoice: FamilyInvoice;
  addPupil: (classId: ClassId, cohort?: Cohort, name?: string) => void;
  updatePupil: (
    id: string,
    patch: Partial<Pick<Pupil, "name" | "classId" | "cohort">>,
  ) => void;
  removePupil: (id: string) => void;
  clear: () => void;
};

const FamilyContext = createContext<FamilyContextValue | null>(null);

function loadState(): { pupils: Pupil[]; cohort: Cohort } {
  if (typeof window === "undefined") return { pupils: [], cohort: "old" };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { pupils: [], cohort: "old" };
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      return { pupils: normalizePupils(parsed), cohort: "old" };
    }
    if (typeof parsed === "object" && parsed !== null) {
      const rec = parsed as { pupils?: unknown; cohort?: unknown };
      return {
        pupils: Array.isArray(rec.pupils) ? normalizePupils(rec.pupils) : [],
        cohort: rec.cohort === "new" ? "new" : "old",
      };
    }
    return { pupils: [], cohort: "old" };
  } catch {
    return { pupils: [], cohort: "old" };
  }
}

function normalizePupils(raw: unknown[]): Pupil[] {
  return raw.flatMap((p) => {
    if (typeof p !== "object" || p === null) return [];
    const rec = p as Partial<Pupil>;
    if (typeof rec.id !== "string" || typeof rec.classId !== "string") return [];
    const cohort: Cohort = rec.cohort === "new" ? "new" : "old";
    return [
      {
        id: rec.id,
        name: typeof rec.name === "string" ? rec.name : "",
        classId: remapClass(cohort, rec.classId as ClassId),
        cohort,
      },
    ];
  });
}

export function FamilyProvider({ children }: { children: ReactNode }) {
  const [pupils, setPupils] = useState<Pupil[]>([]);
  const [cohort, setCohortState] = useState<Cohort>("old");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const loaded = loadState();
    setPupils(loaded.pupils);
    setCohortState(loaded.cohort);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ pupils, cohort }));
  }, [pupils, cohort, ready]);

  const setCohort = useCallback((next: Cohort) => {
    setCohortState(next);
  }, []);

  const addPupil = useCallback(
    (classId: ClassId, nextCohort?: Cohort, name = "") => {
      const c = nextCohort ?? cohort;
      setPupils((prev) => [
        ...prev,
        {
          id: newPupilId(),
          name,
          classId: remapClass(c, classId),
          cohort: c,
        },
      ]);
    },
    [cohort],
  );

  const updatePupil = useCallback(
    (id: string, patch: Partial<Pick<Pupil, "name" | "classId" | "cohort">>) => {
      setPupils((prev) =>
        prev.map((p) => {
          if (p.id !== id) return p;
          const next = { ...p, ...patch };
          if (patch.cohort) {
            next.classId = remapClass(patch.cohort, next.classId);
          }
          return next;
        }),
      );
    },
    [],
  );

  const removePupil = useCallback((id: string) => {
    setPupils((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const clear = useCallback(() => setPupils([]), []);

  const invoice = useMemo(() => computeInvoice(pupils), [pupils]);

  const value = useMemo(
    () => ({
      cohort,
      setCohort,
      pupils,
      invoice,
      addPupil,
      updatePupil,
      removePupil,
      clear,
    }),
    [cohort, setCohort, pupils, invoice, addPupil, updatePupil, removePupil, clear],
  );

  return (
    <FamilyContext.Provider value={value}>{children}</FamilyContext.Provider>
  );
}

export function useFamily() {
  const ctx = useContext(FamilyContext);
  if (!ctx) throw new Error("useFamily must be used within FamilyProvider");
  return ctx;
}
