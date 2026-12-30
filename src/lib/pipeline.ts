/** One stage of the illustrative pipeline run shown on the home page. */
export interface Stage {
  name: string;
  tool: string;
  seconds: number;
  cmd: string;
  out: string;
  /** Servers the stage ends with, shown as it scales out. */
  instances?: number;
}

/** Modelled on the DevSecOps pipeline project; times and output are illustrative. */
export const STAGES: Stage[] = [
  { name: 'Secret detection', tool: 'GitGuardian', seconds: 6, cmd: '$ ggshield secret scan ci', out: 'No secrets have been found' },
  { name: 'Unit and mutation tests', tool: 'Jenkins', seconds: 48, cmd: '$ ./run-tests.sh', out: 'All tests passed' },
  { name: 'Code and library scan', tool: 'SonarQube · Dependency-Check', seconds: 72, cmd: '$ sonar-scanner && dependency-check.sh --scan .', out: 'Quality gate passed' },
  { name: 'Image build and scan', tool: 'Docker · Trivy · Syft', seconds: 36, cmd: '$ trivy image agent-app && syft agent-app -o cyclonedx-json', out: '0 critical vulnerabilities, SBOM written' },
  { name: 'Infrastructure scan', tool: 'Checkov · OPA', seconds: 9, cmd: '$ checkov -d terraform/', out: 'Failed checks: 0' },
  { name: 'Deploy', tool: 'Kubernetes · AWS EKS', seconds: 64, cmd: '$ kubectl rollout status deployment/agent-app', out: 'deployment "agent-app" successfully rolled out', instances: 3 },
  { name: 'Cluster benchmark', tool: 'kube-bench', seconds: 2, cmd: '$ kube-bench run --targets node', out: '0 checks FAIL' },
];

export const totalSeconds = (stages: Stage[]) => stages.reduce((n, s) => n + s.seconds, 0);

/** 7 -> "7s", 64 -> "1m 04s". */
export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  if (s < 60) return `${s}s`;
  return `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s`;
}
