import { Styles } from "./Header.styled";
import { Wallet } from "lucide-react";

export const Header = () => {
  return (
    <div className={Styles.container}>
      <header className="flex items-center gap-2">
        <Wallet className="text-blue-500" />
        <h1 className={Styles.headerText}>Finanzas Personales</h1>
      </header>
    </div>
  );
};
