import React from 'react'
import { Canvas } from "@react-three/fiber"
import { useGLTF, PresentationControls, Stage } from "@react-three/drei"


function Model(props){
    const {scene} = useGLTF('./bitcoin.glb')
    return <primitive object={scene} {...props} /> 
}

const OurModel = () => {
  const isMobile = window.innerWidth <= 768;
  
  return (
    <div className="model-container">
      <div className="model-canvas">
        <Canvas 
          dpr={[1,2]} 
          shadows 
          camera={{fov: isMobile ? 50 : 35}} 
          style={{
            height: isMobile ? "400px" : "600px",
            width: isMobile ? "400px" : "600px",
            borderRadius: "20px"
          }}  
        >
          <color attach="background" args={['#101010']} /> 
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 10, 5]} intensity={1.2} />
          <pointLight position={[-10, -10, -10]} intensity={0.8} />
  
          <PresentationControls 
            speed={1.5} 
            global 
            zoom={isMobile ? 0.4 : 0.6} 
            polar={[-0.1, Math.PI / 4]} 
          >
            <Stage environment={null} intensity={0.8} >
              <Model scale={isMobile ? 0.012 : 0.015} /> 
            </Stage>
          </PresentationControls>
        </Canvas>
      </div>
    </div>
  )
}

export default OurModel

