import AxisEditorialLanding from "@/curso/components/AxisEditorialLanding";
import { axis6Modules, TOTAL_IFT_AXIS6, TOTAL_IFT_PER_MODULE_AXIS6 } from "@/curso/data/axis6Content";

const Axis6LandingPage = () => (
  <AxisEditorialLanding
    axisNumber={6}
    modules={axis6Modules}
    totalIft={TOTAL_IFT_AXIS6}
    totalIftPerModule={TOTAL_IFT_PER_MODULE_AXIS6}
  />
);

export default Axis6LandingPage;