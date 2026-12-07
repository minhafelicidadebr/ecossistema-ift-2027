import AxisEditorialLanding from "@/curso/components/AxisEditorialLanding";
import { axis4Modules, TOTAL_IFT_AXIS4, TOTAL_IFT_PER_MODULE_AXIS4 } from "@/curso/data/axis4Content";

const Axis4LandingPage = () => (
  <AxisEditorialLanding
    axisNumber={4}
    modules={axis4Modules}
    totalIft={TOTAL_IFT_AXIS4}
    totalIftPerModule={TOTAL_IFT_PER_MODULE_AXIS4}
  />
);

export default Axis4LandingPage;