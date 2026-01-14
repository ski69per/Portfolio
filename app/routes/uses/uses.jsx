import usesBackgroundPlaceholder from '~/assets/uses-background-placeholder.jpg';
import usesBackground from '~/assets/uses-background.mp4';
import { Footer } from '~/components/footer';
import { Link } from '~/components/link';
import { List, ListItem } from '~/components/list';
import { Table, TableBody, TableCell, TableHeadCell, TableRow } from '~/components/table';
import {
  ProjectBackground,
  ProjectContainer,
  ProjectHeader,
  ProjectSection,
  ProjectSectionContent,
  ProjectSectionHeading,
  ProjectSectionText,
  ProjectTextRow,
} from '~/layouts/project';
import { baseMeta } from '~/utils/meta';
import styles from './uses.module.css';

export const meta = () => {
  return baseMeta({
    title: 'Uses',
    description: 'A practical overview of the tools, setup, and workflow I use daily to design, build, and ship projects efficiently',
  });
};

export const Uses = () => {
  return (
    <>
      <ProjectContainer className={styles.uses}>
        <ProjectBackground
          src={usesBackground}
          placeholder={usesBackgroundPlaceholder}
          opacity={0.7}
        />
        <ProjectHeader
          title="Uses"
          description="A practical overview of the tools, setup, and workflow I use daily to design, build, and ship projects efficiently."
        />
        <ProjectSection padding="none" className={styles.section}>
          <ProjectSectionContent>
            <ProjectTextRow width="m">
              <ProjectSectionHeading>Development Environment</ProjectSectionHeading>
              <ProjectSectionText as="div">
                <List>
                  <ListItem>
                    <strong>macOS</strong> as my primary operating system for development and daily work.
                  </ListItem>
                  <ListItem>
                    <Link href="https://code.visualstudio.com/">VS Code</Link> as my main editor, 
                    configured for backend, full-stack, and scripting workflows.
                  </ListItem>
                  <ListItem>
                    <strong>Terminal (zsh/Bash)</strong> for development, automation, and system-level tasks.
                  </ListItem>
                  <ListItem>
                    <strong>Chrome & Firefox</strong> for development, debugging, and cross-browser testing.
                  </ListItem>
                </List>
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection padding="none" className={styles.section}>
          <ProjectSectionContent>
            <ProjectTextRow width="m">
              <ProjectSectionHeading>Build & Experimentation Workflow</ProjectSectionHeading>
              <ProjectSectionText as="div">
                <List>
                  <ListItem>
                    I favor <strong>rapid prototyping</strong>, building small, testable versions before scaling features.
                  </ListItem>
                  <ListItem>
                    Lightweight setups and minimal tooling help me validate ideas quickly.
                  </ListItem>
                  <ListItem>
                    Emphasis on clean structure, readable code, and iterative improvement over over-engineering.
                  </ListItem>
                </List>
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection padding="none" className={styles.section}>
          <ProjectSectionContent>
            <ProjectTextRow width="m">
              <ProjectSectionHeading>Version Control & Collaboration</ProjectSectionHeading>
              <ProjectSectionText as="div">
                <List>
                  <ListItem>
                    <Link href="https://git-scm.com/">Git</Link> & <Link href="https://github.com/">GitHub</Link> for 
                    version control and collaboration.
                  </ListItem>
                  <ListItem>
                    Comfortable working with issues, branches, pull requests, and code reviews.
                  </ListItem>
                  <ListItem>
                    Repositories double as documentation and learning spaces.
                  </ListItem>
                </List>
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection padding="none" className={styles.section}>
          <ProjectSectionContent>
            <ProjectTextRow width="m">
              <ProjectSectionHeading>Automation & Productivity</ProjectSectionHeading>
              <ProjectSectionText as="div">
                <List>
                  <ListItem>
                    Automate repetitive tasks to reduce manual effort and speed up development cycles.
                  </ListItem>
                  <ListItem>
                    Use scripts and small utilities to improve consistency and efficiency.
                  </ListItem>
                </List>
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection padding="none" className={styles.section}>
          <ProjectSectionContent>
            <ProjectTextRow stretch width="m">
              <ProjectSectionHeading>Development Setup</ProjectSectionHeading>
              <Table>
                <TableBody>
                  <TableRow>
                    <TableHeadCell>Operating System</TableHeadCell>
                    <TableCell>macOS</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeadCell>Editor</TableHeadCell>
                    <TableCell>VS Code</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeadCell>Terminal</TableHeadCell>
                    <TableCell>zsh/Bash</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeadCell>Browser</TableHeadCell>
                    <TableCell>Chrome & Firefox</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeadCell>Version Control</TableHeadCell>
                    <TableCell>Git + GitHub</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeadCell>Languages</TableHeadCell>
                    <TableCell>Python, JavaScript, Java, Bash</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeadCell>Backend</TableHeadCell>
                    <TableCell>Node.js, Express, Flask</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeadCell>Frontend</TableHeadCell>
                    <TableCell>React, HTML/CSS</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeadCell>NLP & ML</TableHeadCell>
                    <TableCell>NLTK, spaCy, Streamlit</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection padding="none" className={styles.section}>
          <ProjectSectionContent>
            <ProjectTextRow width="m">
              <ProjectSectionHeading>Philosophy</ProjectSectionHeading>
              <ProjectSectionText as="div">
                <List>
                  <ListItem>
                    I value tools that are simple, flexible, and developer-friendly.
                  </ListItem>
                  <ListItem>
                    My setup evolves continuously as I learn and adapt, optimizing for clarity, speed, and real-world impact.
                  </ListItem>
                </List>
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
      </ProjectContainer>
      <Footer />
    </>
  );
};
