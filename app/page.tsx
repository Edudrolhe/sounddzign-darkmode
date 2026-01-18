import Hero from '@/components/Hero'
import Learn from '@/components/Learn'
import Stats from '@/components/Stats'
import Posts from '@/components/Posts'
import Testimonials from '@/components/Testimonials'
import Section from '@/components/Section'

const jsonLd = {"@context":"https://schema.org","@type":"Course",name:"SoundDZign Masterclass",description:"Curso prático de sound design, mix e master.",provider:{"@type":"Organization",name:"SoundDZign",sameAs:"https://example.com"}}

export default function HomePage(){
  return (<>
    <script type='application/ld+json' dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}} />
    <Hero />
    <Section id='conteudo-programatico'>
      <Learn />
    </Section>
    <Section contrast>
      <Stats />
    </Section>
    <Section accent id='posts'>
      <Posts />
    </Section>
    <Section>
      <Testimonials />
    </Section>
  </>)
}
