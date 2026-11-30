import { createContext, useState, type ReactNode } from "react";

interface DataShareContextType {
  name: string;
  setName: React.Dispatch<React.SetStateAction<string>>;
}

export const DataShareContext = createContext<DataShareContextType | null>(
  null,
);

const DataShare = ({ children }: { children: ReactNode }) => {
  const [name, setName] = useState("Akshay");
  return (
    <DataShareContext.Provider value={{ name, setName }}>
      {children}
    </DataShareContext.Provider>
  );
};

export default DataShare;
