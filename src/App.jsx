import Home from "./pages/Home";
import Navbar from "./components/Navbar/Navbar";

import InitialLoader from "./components/Loader/InitialLoader";
import usePreloadImages from "./hooks/usePreloadImages";
import { IMAGE_MANIFEST } from "./utils/imageManifest";

export default function App() {
  const imagesLoaded = usePreloadImages(IMAGE_MANIFEST);

  // 🔒 Block entire app until all images are ready
  if (!imagesLoaded) {
    return <InitialLoader />;
  }

  return (
    <>
      <Navbar />
      <Home />
    </>
  );
}
