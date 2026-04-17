import Navbar from "./navbar.jsx";
import {PerspectiveCamera} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import HackerRoom from "../components/HackerRoom.jsx";
import {Suspense} from "react";
import CanvasLoader from "../components/CanvasLoader.jsx";
import {calculateSizes} from "../constants/index.js";
import {useMediaQuery} from "react-responsive";
import ReactLogo from "../components/ReactLogo.jsx";
import Cube from "../components/Cube.jsx";
import Rings from "../components/Rings.jsx";
import HeroCamera from "../components/HeroCamera.jsx";
import Button from "../components/Button.jsx";

const Hero = () => {

    const isMobile = useMediaQuery({ maxWidth: 787});
    const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024});
    const isSmall = useMediaQuery({ maxWidth: 440});
    const sizes = calculateSizes(isSmall, isMobile, isTablet);

    return (
        <section className="min-h-screen h-screen w-full flex flex-col relative">
            <div className="w-full mx-auto flex flex-col sm:mt-24 mt-20 c-space gap-3">
                <p className="sm:text-2xl text-xl font-medium text-white text-center font-generalsans">
                    Hi, I am Jaurès <span className="waving-hand">👋🏾</span>
                </p>
                <p className="hero_tag text-gray_gradient whitespace-nowrap text-center">I code, I secure, I build</p>
            </div>
            <div className="w-full h-full absolute inset-0">
                <Canvas className="w-full h-full">
                    <Suspense fallback={<CanvasLoader/>}>
                        <PerspectiveCamera makeDefault position={[0, 0, 20]}/>
                        <HeroCamera isMobile={isMobile}>
                            <HackerRoom
                                position={sizes.deskPosition}
                                rotation={[0, 3.2, 0]}
                                scale={sizes.deskScale}
                            />

                        </HeroCamera>
                        <group>
                            <ReactLogo position={sizes.reactLogoPosition}/>
                            <Cube position={sizes.cubePosition}/>
                            <Rings position={sizes.ringPosition}/>
                        </group>

                        <ambientLight intensity={1}/>
                        <directionalLight position={[10, 10, 10]} intensity={1}/>
                    </Suspense>
                </Canvas>
            </div>
            <div className="absolute bottom-7 left-0 right-0 w-full z-10 c-space">
                <a href="#about" className="w-fit">
                    < Button name="Let's work together"  isBeam containerClass="sm:w-fit w-full sm:min-w-96"/>
                </a>
            </div>
        </section>
    )
}
export default Hero