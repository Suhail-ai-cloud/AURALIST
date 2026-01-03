import TakeCloserLook from "../components/TakeCloserLook/TakeCloserLook";
import Hero from "../components/hero/Hero";
import FormProportion from "../components/formProportion/FormProportion";
import EnclosureBuild from "../components/enclosureBuild/EnclosureBuild";
import FrontGrille from "../components/FrontGrille/FrontGrille";
import DesignedToMove from "../components/DesignedToMove/DesignedToMove";
import GripSection from "../components/GripSection/GripSection";
import EngineeredInside from "../components/EngineeredInside/EngineeredInside";
import ControlRefined from "../components/ControlRefined/ControlRefined";
import TopControls from "../components/TopControls/TopControls";
import Highlights from "../components/Highlights/Highlights";

export default function Home() {
  return (
    <>
    
      <Hero />
      <FormProportion />
      <EnclosureBuild/>
      <Highlights/>
      <FrontGrille/>
      <TakeCloserLook/>
      <DesignedToMove/>
      <TopControls/>
      <GripSection/>
      
      <ControlRefined/>
      <EngineeredInside/>
      
    </>
  );
}
