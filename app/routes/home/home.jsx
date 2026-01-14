import { Footer } from '~/components/footer';
import { baseMeta } from '~/utils/meta';
import { Intro } from './intro';
import { Profile } from './profile';
import { Skills } from './skills';
import { ProjectSummary } from './project-summary';
import { useEffect, useRef, useState } from 'react';
import config from '~/config.json';
import styles from './home.module.css';

// CommitCadence images
import commitcadenceTexture from '~/assets/commitcadence.jpg';
import commitcadenceTextureLarge from '~/assets/commitcadence-large.jpg';
import commitcadenceTexturePlaceholder from '~/assets/commitcadence-placeholder.jpg';

// Denote images
import denoteTexture from '~/assets/denote.jpg';
import denoteTextureLarge from '~/assets/denote-large.jpg';
import denoteTexturePlaceholder from '~/assets/denote-placeholder.jpg';

// Sentiment Analyser images
import sentimentTexture from '~/assets/sentiment.jpg';
import sentimentTextureLarge from '~/assets/sentiment-large.jpg';
import sentimentTexturePlaceholder from '~/assets/sentiment-placeholder.jpg';

// Prefetch draco decoader wasm
export const links = () => {
  return [
    {
      rel: 'prefetch',
      href: '/draco/draco_wasm_wrapper.js',
      as: 'script',
      type: 'text/javascript',
      importance: 'low',
    },
    {
      rel: 'prefetch',
      href: '/draco/draco_decoder.wasm',
      as: 'fetch',
      type: 'application/wasm',
      importance: 'low',
    },
  ];
};

export const meta = () => {
  return baseMeta({
    title: 'Full-Stack Developer',
    description: `Portfolio of ${config.name} — a full-stack developer and student at BMSCE working on web apps, NLP projects, and open source contributions with a focus on automation and decentralized systems.`,
  });
};

export const Home = () => {
  const [visibleSections, setVisibleSections] = useState([]);
  const [scrollIndicatorHidden, setScrollIndicatorHidden] = useState(false);
  const intro = useRef();
  const projectOne = useRef();
  const projectTwo = useRef();
  const projectThree = useRef();
  const details = useRef();
  const skills = useRef();

  useEffect(() => {
    const sections = [intro, projectOne, projectTwo, projectThree, details, skills];

    const sectionObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const section = entry.target;
            observer.unobserve(section);
            if (visibleSections.includes(section)) return;
            setVisibleSections(prevSections => [...prevSections, section]);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );

    const indicatorObserver = new IntersectionObserver(
      ([entry]) => {
        setScrollIndicatorHidden(!entry.isIntersecting);
      },
      { rootMargin: '-100% 0px 0px 0px' }
    );

    sections.forEach(section => {
      sectionObserver.observe(section.current);
    });

    indicatorObserver.observe(intro.current);

    return () => {
      sectionObserver.disconnect();
      indicatorObserver.disconnect();
    };
  }, [visibleSections]);

  return (
    <div className={styles.home}>
      <Intro
        id="intro"
        sectionRef={intro}
        scrollIndicatorHidden={scrollIndicatorHidden}
      />
      <ProjectSummary
        id="project-1"
        sectionRef={projectOne}
        visible={visibleSections.includes(projectOne.current)}
        index={1}
        title="CommitCadence - GitHub Contribution Art"
        description="A tool that lets you design custom patterns on your GitHub contribution calendar using backdated commits and automation"
        buttonText="View on GitHub"
        buttonLink="https://github.com/bigdadongit/CommitCadence"
        model={{
          type: 'laptop',
          alt: 'CommitCadence project screenshot',
          textures: [
            {
              srcSet: `${commitcadenceTexture} 1280w, ${commitcadenceTextureLarge} 2560w`,
              placeholder: commitcadenceTexturePlaceholder,
            },
          ],
        }}
      />
      <ProjectSummary
        id="project-2"
        alternate
        sectionRef={projectTwo}
        visible={visibleSections.includes(projectTwo.current)}
        index={2}
        title="Denote - Decentralized Notes Sharing"
        description="A peer-to-peer notes sharing app using IPFS and Pinata for decentralized storage with ratings and discovery features"
        buttonText="View on GitHub"
        buttonLink="https://github.com/bigdadongit/Denote"
        model={{
          type: 'phone',
          alt: 'Denote project screenshot',
          textures: [
            {
              srcSet: `${denoteTexture} 375w, ${denoteTextureLarge} 750w`,
              placeholder: denoteTexturePlaceholder,
            },
          ],
        }}
      />
      <ProjectSummary
        id="project-3"
        sectionRef={projectThree}
        visible={visibleSections.includes(projectThree.current)}
        index={3}
        title="Sentiment Analyser - NLP Web App"
        description="An NLP-based sentiment analysis web app built with Python and Streamlit for analyzing text sentiment in real-time"
        buttonText="View on GitHub"
        buttonLink="https://github.com/bigdadongit/Sentiment-Analyser"
        model={{
          type: 'laptop',
          alt: 'Sentiment Analyser project screenshot',
          textures: [
            {
              srcSet: `${sentimentTexture} 1280w, ${sentimentTextureLarge} 2560w`,
              placeholder: sentimentTexturePlaceholder,
            },
          ],
        }}
      />
      <Profile
        sectionRef={details}
        visible={visibleSections.includes(details.current)}
        id="details"
      />
      <Skills
        sectionRef={skills}
        visible={visibleSections.includes(skills.current)}
        id="skills"
      />
      <Footer />
    </div>
  );
};
