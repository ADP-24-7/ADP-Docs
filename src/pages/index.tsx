import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import clsx from 'clsx';
import type {ReactNode} from 'react';
import styles from './index.module.css';

const primaryLinks = [
  {
    title: 'Core Concepts',
    to: '/docs/concepts/evidence',
    description: 'Evidence, policy lifecycle, runtime decision model.',
  },
  {
    title: 'Architecture',
    to: '/docs/architecture/overview',
    description: 'Control plane, data plane, evaluation plane, operations plane.',
  },
  {
    title: 'Security',
    to: '/docs/security/overview',
    description: 'Data protection, egress control, secrets, auditability.',
  },
  {
    title: 'Reference',
    to: '/docs/reference/policy-contract',
    description: 'Policy contract and shared cross-service vocabulary.',
  },
];

const popularGuides = [
  {title: 'How It Works', to: '/docs/getting-started/how-it-works'},
  {title: 'Evaluation to Policy', to: '/docs/guides/evaluation-to-policy'},
  {title: 'Shadow Validation', to: '/docs/guides/shadow-validation'},
];

export default function Home(): ReactNode {
  return (
    <Layout
      title="Financial Privacy Gateway"
      description="Evidence-driven privacy control for financial AI, SaaS and Digital Assets.">
      <header className={clsx('hero', styles.hero)}>
        <div className="container">
          <p className={styles.eyebrow}>Financial Privacy Gateway</p>
          <h1 className="hero__title">Evidence-driven privacy control</h1>
          <p className="hero__subtitle">
            금융권 AI, SaaS, Cloud, Digital Asset 활용에서 외부 전송 전 Privacy, Utility,
            Operational Safety 근거를 평가하고 Gateway Policy로 연결합니다.
          </p>
          <div className={styles.heroActions}>
            <Link className="button button--primary button--lg" to="/docs/getting-started/overview">
              Get Started
            </Link>
            <Link className="button button--secondary button--lg" to="/docs/architecture/overview">
              Architecture
            </Link>
          </div>
        </div>
      </header>
      <main>
        <section className="homepageSection">
          <div className="container">
            <div className="docGrid">
              {primaryLinks.map((item) => (
                <Link className="docCard" to={item.to} key={item.title}>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section className="homepageSection">
          <div className="container">
            <h2>Popular Guides</h2>
            <div className={styles.guideList}>
              {popularGuides.map((item) => (
                <Link to={item.to} key={item.title}>
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
