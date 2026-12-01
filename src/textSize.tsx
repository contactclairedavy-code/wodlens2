import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getProfil, setProfil } from "./services/storage";
import { applyTailleTexte } from "./theme";
import type { TailleTexte } from "./types";

interface TextSizeContextValue {
  taille: TailleTexte;
  setTaille: (t: TailleTexte) => void;
}

const TextSizeContext = createContext<TextSizeContextValue>({
  taille: "normal",
  setTaille: () => {},
});

export function TextSizeProvider({ children }: { children: ReactNode }) {
  const [taille, setTailleState] = useState<TailleTexte>("normal");

  useEffect(() => {
    getProfil().then((p) => {
      const t = p.tailleTexte ?? "normal";
      setTailleState(t);
      applyTailleTexte(t);
    });
  }, []);

  const setTaille = (t: TailleTexte) => {
    setTailleState(t);
    applyTailleTexte(t);
    void getProfil().then((p) => setProfil({ ...p, tailleTexte: t }));
  };

  return (
    <TextSizeContext.Provider value={{ taille, setTaille }}>
      {children}
    </TextSizeContext.Provider>
  );
}

export function useTextSize(): TextSizeContextValue {
  return useContext(TextSizeContext);
}
