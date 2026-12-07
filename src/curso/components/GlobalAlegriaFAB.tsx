import { useLocation } from "react-router-dom";
import AlegriaFAB from "@/curso/components/AlegriaFAB";

/**
 * Monta a AlegrIA flutuante em todas as telas, exceto nas páginas de
 * estudo dos eixos (/curso/eixo-N/aprender), onde a mentora já aparece
 * em destaque no painel hero — evitando duplicidade de canais de chat.
 */
const GlobalAlegriaFAB = () => {
  const { pathname } = useLocation();
  const isModuleStudy = /^\/curso\/eixo-\d+\/aprender/.test(pathname);
  const isAuth = pathname.startsWith("/auth?redirect=/ciencia-da-felicidade/painel");
  if (isModuleStudy || isAuth) return null;
  return <AlegriaFAB />;
};

export default GlobalAlegriaFAB;
