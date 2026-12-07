import { Navigate } from "react-router-dom";

/**
 * Rota legada `/ciencia-da-felicidade/curso` redirecionada diretamente
 * para a jornada dos 7 Pilares em `/ciencia-da-felicidade#jornada-7-eixos`,
 * eliminando a etapa intermediária redundante na experiência do aluno.
 */
const CoursePage = () => {
  return <Navigate to="/ciencia-da-felicidade#jornada-7-eixos" replace />;
};

export default CoursePage;
