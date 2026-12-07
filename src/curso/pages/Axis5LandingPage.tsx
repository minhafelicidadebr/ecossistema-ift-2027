import AxisEditorialLanding from "@/curso/components/AxisEditorialLanding";
import { axis5Modules, TOTAL_IFT_AXIS5, TOTAL_IFT_PER_MODULE_AXIS5 } from "@/curso/data/axis5Content";

const Axis5LandingPage = () => (
  <AxisEditorialLanding
    axisNumber={5}
    modules={axis5Modules}
    totalIft={TOTAL_IFT_AXIS5}
    totalIftPerModule={TOTAL_IFT_PER_MODULE_AXIS5}
  />
);

export default Axis5LandingPage;