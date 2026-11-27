/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ContactFooter } from './components/ContactFooter';
import { CoreCompetencies } from './components/CoreCompetencies';
import { CredentialsSection } from './components/CredentialsSection';
import { ExperienceEducation } from './components/ExperienceEducation';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsShowcase } from './components/ProjectsShowcase';

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-[#F3ECE4] text-[#231710]">
      <Navbar />
      <main>
        <Hero />
        <CoreCompetencies />
        <ExperienceEducation />
        <ProjectsShowcase />
        <CredentialsSection />
      </main>
      <ContactFooter />
    </div>
  );
}
