import { Button } from '~/components/button';
import { Divider } from '~/components/divider';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import { Fragment } from 'react';
import styles from './skills.module.css';

const skillsData = [
  {
    category: 'Programming Languages',
    skills: ['Python', 'Java', 'JavaScript', 'C++', 'SQL', 'HTML & CSS'],
  },
  {
    category: 'Backend & Full-Stack',
    skills: [
      'Node.js & Express.js',
      'RESTful API Design',
      'JWT Authentication',
      'Server-Side Development',
      'Full-Stack Architecture',
    ],
  },
  {
    category: 'Mobile & Frontend',
    skills: ['Android Development', 'Jetpack Compose', 'React', 'Material Design'],
  },
  {
    category: 'Machine Learning & NLP',
    skills: [
      'Sentiment Analysis & Text Classification',
      'CNN & SVM Models',
      'TensorFlow & PyTorch',
      'Pandas, NumPy, Scikit-learn',
    ],
  },
  {
    category: 'Databases & Storage',
    skills: ['MongoDB', 'MySQL', 'AWS S3', 'IPFS (Pinata)'],
  },
  {
    category: 'DevOps & Tools',
    skills: ['Git & GitHub', 'Docker', 'AWS Fundamentals', 'VS Code'],
  },
];

export const Skills = ({ visible, sectionRef, id }) => {
  const titleId = `${id}-title`;

  return (
    <Section
      className={styles.skills}
      data-visible={visible}
      ref={sectionRef}
      id={id}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <Transition in={visible} timeout={0}>
        {({ visible: transitionVisible }) => (
          <Fragment>
            <Heading className={styles.title} data-visible={transitionVisible} level={3} id={titleId}>
              Skills
            </Heading>
            <Text
              className={styles.description}
              data-visible={transitionVisible}
              size="l"
              as="p"
            >
              Technologies and concepts I use to design, build, and ship real-world applications across backend, full-stack, mobile, and applied AI.
            </Text>
            <Divider className={styles.divider} data-visible={transitionVisible} />
            <div className={styles.grid}>
              {skillsData.map((group, index) => (
                <div
                  key={group.category}
                  className={styles.category}
                  data-visible={transitionVisible}
                  style={{
                    '--delay': `${index * 100}ms`,
                  }}
                >
                  <Heading className={styles.categoryTitle} level={4}>
                    {group.category}
                  </Heading>
                  <ul className={styles.skillsList}>
                    {group.skills.map(skill => (
                      <li key={skill} className={styles.skill}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Button
              secondary
              className={styles.button}
              data-visible={transitionVisible}
              href="/contact"
              icon="send"
            >
              Send me a message
            </Button>
          </Fragment>
        )}
      </Transition>
    </Section>
  );
};
