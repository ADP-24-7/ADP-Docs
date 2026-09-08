import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    {
      type: 'category',
      label: 'Overview',
      items: [
        'overview/introduction',
        'overview/why-financial-privacy-gateway',
        'overview/scope',
        'overview/terminology',
      ],
    },
    {
      type: 'category',
      label: 'Getting Started',
      items: [
        'getting-started/overview',
        'getting-started/how-it-works',
        'getting-started/first-decision-flow',
      ],
    },
    {
      type: 'category',
      label: 'Core Concepts',
      items: [
        'concepts/workload',
        'concepts/evidence',
        'concepts/evidence-maturity',
        'concepts/policy-lifecycle',
        'concepts/decision-model',
        'concepts/data-classification',
        'concepts/privacy-transform',
        'concepts/policy-vs-runtime-decision',
      ],
    },
    {
      type: 'category',
      label: 'Architecture',
      items: [
        'architecture/overview',
        'architecture/system-context',
        'architecture/control-and-data-plane',
        'architecture/component-boundaries',
        'architecture/data-flow',
        'architecture/storage',
        'architecture/deployment',
      ],
    },
    {
      type: 'category',
      label: 'Guides',
      items: [
        'guides/evaluation-to-policy',
        'guides/create-policy-candidate',
        'guides/shadow-validation',
        'guides/activate-policy',
        'guides/rollback-policy',
        'guides/ai-pack',
        'guides/saas-pack',
        'guides/digital-asset-pack',
      ],
    },
    {
      type: 'category',
      label: 'Reference',
      items: [
        'reference/policy-contract',
        'reference/evaluation-artifact',
        'reference/decision-reason-codes',
        'reference/policy-status',
        'reference/evidence-status',
        'reference/api/index',
        'reference/configuration/index',
      ],
    },
    {
      type: 'category',
      label: 'Security',
      items: [
        'security/overview',
        'security/data-protection',
        'security/identity-and-access',
        'security/external-egress',
        'security/secrets-and-keys',
        'security/auditability',
      ],
    },
    {
      type: 'category',
      label: 'Operations',
      items: [
        'operations/observability',
        'operations/policy-release',
        'operations/application-release',
        'operations/incident-response',
        'operations/backup-and-recovery',
      ],
    },
    {
      type: 'category',
      label: 'Troubleshooting',
      items: [
        'troubleshooting/ncp-artifact-handoff',
      ],
    },
    {
      type: 'category',
      label: 'Evidence / Benchmark',
      items: [
        'evidence/methodology',
        'evidence/benchmark-design',
        'evidence/privacy-utility-tradeoff',
        'evidence/limitations',
      ],
    },
    'release-notes/index',
  ],
};

export default sidebars;
