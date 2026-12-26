'use client'

import { AboutCertificatesSection } from '@/components/custom/about/about-certificates-section'
import { AboutEducationSection } from '@/components/custom/about/about-education-section'
import { AboutExperienceSection } from '@/components/custom/about/about-experience-section'
import { AboutHardSkillsSection } from '@/components/custom/about/about-hard-skills-section'
import { AboutLanguagesSection } from '@/components/custom/about/about-languages-section'
import { AboutPersonalInfo } from '@/components/custom/about/about-personal-info'
import { AboutProfessionalProfile } from '@/components/custom/about/about-professional-profile'
import { AboutSoftSkillsSection } from '@/components/custom/about/about-soft-skills-section'
import { PageShell } from '@/components/custom/page-shell'
import { SlideIn } from '@/components/custom/slide-in'
import { useScrollToSearchAnchor } from '@/hooks/use-scroll-to-search-anchor'
import { useUser } from '@/hooks/use-user'

export function About() {
  const { user } = useUser()
  useScrollToSearchAnchor()

  return (
    <PageShell>
      <div className="space-y-8 overflow-x-clip">
        <SlideIn from="left">
          <AboutProfessionalProfile profile={user.professionalProfile} />
        </SlideIn>
        <SlideIn from="right">
          <AboutPersonalInfo
            address={user.address}
            email={user.email}
            location={user.location}
            phone={user.phone}
          />
        </SlideIn>
        <SlideIn from="left">
          <AboutHardSkillsSection skills={user.hardSkills} />
        </SlideIn>
        <SlideIn from="right">
          <AboutExperienceSection experiences={user.experiences} />
        </SlideIn>
        <SlideIn from="left">
          <AboutEducationSection formations={user.formations} />
        </SlideIn>
        <SlideIn from="right">
          <AboutCertificatesSection certificates={user.certificates} />
        </SlideIn>
        {/* <AboutRecommendationsSection recommendations={user.recomendations} /> */}
        <SlideIn from="left">
          <AboutLanguagesSection languages={user.languages} />
        </SlideIn>
        <SlideIn from="right">
          <AboutSoftSkillsSection skills={user.softSkills} />
        </SlideIn>
      </div>
    </PageShell>
  )
}
