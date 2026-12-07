import AxisLearningWorkspace from "@/curso/components/AxisLearningWorkspace";
import { axis1Modules, TOTAL_IFT_AXIS1, TOTAL_IFT_PER_MODULE } from "@/curso/data/axis1Content";

const Axis1Page = () => (
  <AxisLearningWorkspace
    axisNumber={1}
    modules={axis1Modules}
    totalIft={TOTAL_IFT_AXIS1}
    totalIftPerModule={TOTAL_IFT_PER_MODULE}
  />
);

export default Axis1Page;
