import { Button } from '~/components/button';
import { DecoderText } from '~/components/decoder-text';
import { Divider } from '~/components/divider';
import { Footer } from '~/components/footer';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { tokens } from '~/components/theme-provider/theme';
import { Transition } from '~/components/transition';
import { numToMs } from '~/utils/style';
import { baseMeta } from '~/utils/meta';
import styles from './contact.module.css';

export const meta = () => {
  return baseMeta({
    title: 'Contact',
    description:
      'Get in touch if you are interested in discussing a project or if you just want to say hi',
  });
};

export const Contact = () => {
  const initDelay = tokens.base.durationS;

  return (
    <Section className={styles.contact}>
      <Transition unmount in={true} timeout={1600}>
        {({ status, nodeRef }) => (
          <div className={styles.form} ref={nodeRef}>
            <Heading
              className={styles.title}
              data-status={status}
              level={3}
              as="h1"
              style={getDelay(tokens.base.durationXS, initDelay, 0.3)}
            >
              <DecoderText text="Get in touch" start={status !== 'exited'} delay={300} />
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
              Feel free to reach out if you are interested in discussing a project, collaboration, or just want to say hi.
            </Text>
            <div
              className={styles.emailContainer}
              data-status={status}
              style={getDelay(tokens.base.durationS, initDelay, 0.6)}
            >
              <Text
                className={styles.emailLabel}
                size="m"
                as="p"
              >
                Email me at:
              </Text>
              <a
                href="mailto:paarth.sanyal@gmail.com"
                className={styles.emailLink}
              >
                paarth.sanyal@gmail.com
              </a>
            </div>
            <Button
              secondary
              className={styles.button}
              data-status={status}
              style={getDelay(tokens.base.durationM, initDelay, 0.7)}
              href="mailto:paarth.sanyal@gmail.com"
              icon="send"
            >
              Send email
            </Button>
          </div>
        )}
      </Transition>
      <Footer className={styles.footer} />
    </Section>
  );
};

function getDelay(delayMs, offset = numToMs(0), multiplier = 1) {
  const numDelay = Number(delayMs.replace('ms', '')) * multiplier;
  return { delay: numToMs((Number(offset.replace('ms', '')) + numDelay).toFixed(0)) };
}
