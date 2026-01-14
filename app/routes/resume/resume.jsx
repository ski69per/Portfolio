import { Button } from '~/components/button';
import { DecoderText } from '~/components/decoder-text';
import { Divider } from '~/components/divider';
import { Footer } from '~/components/footer';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import { tokens } from '~/components/theme-provider/theme';
import { baseMeta } from '~/utils/meta';
import styles from './resume.module.css';

export const meta = () => {
  return baseMeta({
    title: 'Resume',
    description: 'Download my resume to learn more about my experience, skills, and projects.',
  });
};

export const Resume = () => {
  const initDelay = tokens.base.durationS;

  return (
    <Section className={styles.resume}>
      <Transition unmount in={true} timeout={1600}>
        {({ status, nodeRef }) => (
          <div className={styles.content} ref={nodeRef}>
            <Heading
              className={styles.title}
              data-status={status}
              level={3}
              as="h1"
              style={getDelay(tokens.base.durationXS, initDelay, 0.3)}
            >
              <DecoderText text="Resume" start={status !== 'exited'} delay={300} />
            </Heading>
            <Divider
              className={styles.divider}
              data-status={status}
              style={getDelay(tokens.base.durationXS, initDelay, 0.4)}
            />
            <Text
              className={styles.description}
              data-status={status}
              size="l"
              as="p"
              style={getDelay(tokens.base.durationXS, initDelay, 0.5)}
            >
              View or download my resume to learn more about my experience and qualifications.
            </Text>
            <Button
              className={styles.downloadButton}
              data-status={status}
              style={getDelay(tokens.base.durationM, initDelay, 0.6)}
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              icon="arrow-down"
            >
              Download Resume
            </Button>
            <div
              className={styles.pdfContainer}
              data-status={status}
              style={getDelay(tokens.base.durationL, initDelay, 0.7)}
            >
              <iframe
                src="/resume.pdf"
                className={styles.pdfViewer}
                title="Resume PDF"
              />
            </div>
          </div>
        )}
      </Transition>
      <Footer className={styles.footer} />
    </Section>
  );
};

function getDelay(delayMs, offset, multiplier = 1) {
  const numDelay = Number(delayMs.replace('ms', '')) * multiplier;
  return { delay: `${Number(offset.replace('ms', '')) + numDelay}ms` };
}
