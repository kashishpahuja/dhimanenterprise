import React from 'react'
import CurvedWorkMarquee from './components/CurvedWorkMarquee'
import SpatialViewShowcase from './components/SpatialViewShowcase'
import FlythroughSection from './components/FlythroughSection'
function page() {
  return (
    <div>
            <FlythroughSection hero>
        <section className="wrap py-16 text-center md:py-24">
          <h1 className="mx-auto max-w-4xl text-4xl font-medium leading-[1.05] md:text-7xl">
            Where design meets manufacturing excellence
          </h1>
          <p className="mt-6 text-lg text-neutral-600">
            Design, production, finishing and execution under one roof.
          </p>
        </section>
      </FlythroughSection>
      <CurvedWorkMarquee/>
      <SpatialViewShowcase/>
    </div>
  )
}

export default page