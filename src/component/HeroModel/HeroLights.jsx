import React from 'react'

function HeroLights() {
    return (
        <>
          <spotLight
           position={[2,5,6]}
           intensity={100}
           penumbra={0.2}
           color="white"
          />
        </>
    )
}

export default HeroLights