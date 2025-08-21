import React, { useRef } from 'react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger)

function ShowcaseSection() {
  const sectionRef = useRef(null);
  const project1Ref = useRef(null);
  const Project2Ref = useRef(null);
  const project3Ref = useRef(null);

  useGSAP(() => {
    //renders only once
    const projects = [project1Ref.current, Project2Ref.current, project3Ref.current];
    projects.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 50, opacity: 0
        },
        {
          y: 0, opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100"
          }
        }
      )
    })
    gsap.fromTo(sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    )
  }, [])
  return (
    <section ref={sectionRef} id="work" className='app-showcase'>
      <div className='w-full'>
        <div className='showcaselayout'>
          {/* left section */}
          <div className='first-project-wrapper' ref={project1Ref}>
            <div className='image-wrapper'>
              <img src="/images/project1.png" alt="project1" />
            </div>
            <div className='text-content'>
              <h2>Dashboard to analyse data</h2>
              <p className='text-white-50 md:text-xl'>
                An App built with react native expo and tailwind css for a fast userfriendly experience.
              </p>
            </div>
          </div>
          {/* Risght section */}
          <div className='project-list-wrapper overflow-hidden'>
            <div className='project' ref={Project2Ref}>
              <div className='image-wrapper bg-[#ffefdb]'>
                <img src="/images/project2.png" alt="project2" />
              </div>
              <h2>Library Management System</h2>
            </div>
          </div>
          <div className='project-list-wrapper overflow-hidden'>
            <div className='project' ref={project3Ref}>
              <div className='image-wrapper bg-[#ffe7eb]'>
                <img src="/images/project3.png" alt="project2" />
              </div>
              <h2>YC Directory - A startup showcase App</h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ShowcaseSection