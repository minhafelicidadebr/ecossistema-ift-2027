import AxisLearningWorkspace from "@/curso/components/AxisLearningWorkspace";
import { axis5Modules, TOTAL_IFT_AXIS5, TOTAL_IFT_PER_MODULE_AXIS5 } from "@/curso/data/axis5Content";

const Axis5Page = () => (
  <AxisLearningWorkspace
    axisNumber={5}
    modules={axis5Modules}
    totalIft={TOTAL_IFT_AXIS5}
    totalIftPerModule={TOTAL_IFT_PER_MODULE_AXIS5}
  />
);

export default Axis5Page;