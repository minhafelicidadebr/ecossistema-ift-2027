import AxisEditorialLanding from "@/curso/components/AxisEditorialLanding";
import { axis3Modules, TOTAL_IFT_AXIS3, TOTAL_IFT_PER_MODULE_AXIS3 } from "@/curso/data/axis3Content";

const Axis3LandingPage = () => (
  <AxisEditorialLanding
    axisNumber={3}
    modules={axis3Modules}
    totalIft={TOTAL_IFT_AXIS3}
    totalIftPerModule={TOTAL_IFT_PER_MODULE_AXIS3}
  />
);

export default Axis3LandingPage;
