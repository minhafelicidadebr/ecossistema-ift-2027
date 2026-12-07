import AxisLearningWorkspace from "@/curso/components/AxisLearningWorkspace";
import { axis7Modules, TOTAL_IFT_AXIS7, TOTAL_IFT_PER_MODULE_AXIS7 } from "@/curso/data/axis7Content";

const Axis7Page = () => (
  <AxisLearningWorkspace
    axisNumber={7}
    modules={axis7Modules}
    totalIft={TOTAL_IFT_AXIS7}
    totalIftPerModule={TOTAL_IFT_PER_MODULE_AXIS7}
  />
);

export default Axis7Page;