import AxisLearningWorkspace from "@/curso/components/AxisLearningWorkspace";
import { axis2Modules, TOTAL_IFT_AXIS2, TOTAL_IFT_PER_MODULE_AXIS2 } from "@/curso/data/axis2Content";

const Axis2Page = () => (
  <AxisLearningWorkspace
    axisNumber={2}
    modules={axis2Modules}
    totalIft={TOTAL_IFT_AXIS2}
    totalIftPerModule={TOTAL_IFT_PER_MODULE_AXIS2}
  />
);

export default Axis2Page;
