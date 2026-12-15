import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Code2, Download, Play, RotateCcw } from 'lucide-react';
import { AppTab } from '../types';
import { REPOSITORY_URL } from '../runtime';

const modules = {
  [AppTab.LITERATURE]: { step: '01', title: 'Literature intelligence', subtitle: 'From scientific literature to structured thermodynamic knowledge.', input: 'Scientific PDF', output: 'Literature report · phase models · TDB text', detail: 'Inspect the literature analysis interface and the workflow for extracting thermodynamic values, phase models and assessment notes.', steps: ['Select a scientific paper', 'Review the extraction settings', 'Inspect structured outputs'] },
  [AppTab.STRUCTURING]: { step: '02', title: 'Structure the evidence', subtitle: 'Organize experimental observations for a CALPHAD assessment.', input: 'Experimental tables and images', output: 'ESPEI-compatible JSON datasets', detail: 'Explore the dataset editor, component and phase definitions, and the workspace used to prepare thermodynamic observations.', steps: ['Define components and phases', 'Organize observations', 'Export structured JSON'] },
  [AppTab.WIZARD]: { step: '03', title: 'Build the assessment', subtitle: 'Configure model generation and parameter optimization.', input: 'Phase model + experimental datasets', output: 'Assessment configuration · thermodynamic database', detail: 'Inspect the ESPEI configuration workflow, model choices and parameter-generation controls before running a local assessment.', steps: ['Select models and datasets', 'Configure parameter generation', 'Review the assessment configuration'] },
  [AppTab.ADVANCED_OPT]: { step: '04', title: 'Refine the parameters', subtitle: 'Explore the controls for advanced optimization.', input: 'Initial thermodynamic database', output: 'Optimization logs · candidate parameters', detail: 'Review parameter selection, optimization settings and the interface for comparing candidate databases. Optimization requires the local backend.', steps: ['Select adjustable parameters', 'Set the optimization strategy', 'Compare candidate databases'] },
  [AppTab.UNCERTAINTY]: { step: '05', title: 'Explore uncertainty', subtitle: 'Inspect how thermodynamic uncertainty is presented.', input: 'Database + posterior samples', output: 'Uncertainty visualization', detail: 'Explore the uncertainty-analysis controls and the presentation of uncertainty in calculated thermodynamic quantities.', steps: ['Choose a database and samples', 'Define calculation conditions', 'Inspect uncertainty outputs'] },
  [AppTab.MONITOR]: { step: '06', title: 'Follow the computation', subtitle: 'Review the interface for MCMC configuration and monitoring.', input: 'MCMC configuration', output: 'Trace plots · probability history · logs', detail: 'Inspect sampling settings, parameter selection and the panels used to monitor a locally running calculation.', steps: ['Configure the sampler', 'Review monitoring panels', 'Inspect trace and log outputs'] },
  [AppTab.ANALYSIS]: { step: '07', title: 'Examine the assessment', subtitle: 'Connect model parameters with thermodynamic predictions.', input: 'Assessed database + conditions', output: 'Property plots · phase equilibria', detail: 'Explore calculation settings and analysis panels for properties and equilibria. The curve below is a synthetic illustration, not a calculated result.', steps: ['Select the database', 'Define phases and conditions', 'Review calculated properties'] },
};

const example = {
  description: 'Synthetic interface example only; not experimental data or a validated thermodynamic calculation.',
  components: ['AL', 'MG'], output: 'HM_MIX', units: 'J/mol',
  points: Array.from({ length: 21 }, (_, i) => {
    const x = i / 20;
    return { x_MG: x, value: Math.round(-12000 * x * (1 - x)) };
  }),
};

export default function DemoShowcase({ tab, onExplore }: { tab: AppTab; onExplore: () => void }) {
  const module = modules[tab];
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(0);
  useEffect(() => { setPlaying(false); setStep(0); }, [tab]);
  const download = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(example, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url; link.download = 'thermoai-synthetic-demo.json'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return <div className="demo-showcase">
    <div className="demo-eyebrow"><span className="demo-dot" /> FRONTEND DEMONSTRATION <span className="demo-step">WORKFLOW / {module.step}</span></div>
    <div className="demo-hero">
      <div><p className="demo-kicker">THERMOAI STUDIO</p><h1>{module.title}</h1><p className="demo-subtitle">{module.subtitle}</p><p className="demo-description">{module.detail}</p>
        <div className="demo-actions"><button onClick={onExplore} className="demo-primary">Explore the interface <ArrowRight size={16} /></button><a href={REPOSITORY_URL} target="_blank" rel="noreferrer"><Code2 size={16} /> Source code</a></div>
      </div>
      <div className="demo-workflow-card"><span className="demo-card-label">MODULE WORKFLOW</span><div className="demo-flow-item"><span>INPUT</span><strong>{module.input}</strong></div><ArrowRight className="demo-flow-arrow" size={20}/><div className="demo-flow-item"><span>OUTPUT</span><strong>{module.output}</strong></div><p>Full execution requires local deployment.</p></div>
    </div>
    <div className="demo-grid">
      <section className="demo-panel"><div className="demo-panel-title"><h2>Workflow walkthrough</h2><span>ILLUSTRATIVE</span></div>
        <p className="demo-small">Step through the workflow. This interaction does not run AI or a thermodynamic calculation.</p>
        <ol className="demo-steps">{module.steps.map((label, i) => <li key={label} className={playing && i <= step ? 'is-active' : ''}><span>{playing && i < step ? <Check size={14}/> : `0${i + 1}`}</span><div><strong>{label}</strong><small>{playing && i === step ? 'Current walkthrough step' : 'Workflow stage'}</small></div></li>)}</ol>
        <button className="demo-secondary" onClick={() => { if (!playing) { setPlaying(true); setStep(0); } else if (step < 2) setStep(step + 1); else { setPlaying(false); setStep(0); } }}>{playing && step === 2 ? <RotateCcw size={14}/> : <Play size={14}/>}{!playing ? 'Start walkthrough' : step < 2 ? 'Next step' : 'Reset walkthrough'}</button>
      </section>
      <section className="demo-panel"><div className="demo-panel-title"><h2>Example visualization</h2><span>SYNTHETIC DATA</span></div><p className="demo-small">A schematic mixing-enthalpy curve for exploring the presentation.</p>
        <svg viewBox="0 0 420 206" role="img" aria-label="Synthetic mixing enthalpy curve, not a scientific calculation" className="demo-chart"><g stroke="#26313f" strokeWidth="1">{[30,70,110,150].map(y => <line key={y} x1="48" y1={y} x2="394" y2={y}/>)}{[48,134,221,307,394].map(x => <line key={x} x1={x} y1="30" x2={x} y2="150"/>)}</g><path d={'M '+example.points.map(p => `${48+p.x_MG*346},${30-p.value/3000*120}`).join(' L ')} fill="none" stroke="#f97316" strokeWidth="3"/>{example.points.filter((_,i)=>i%2===0).map(p=><circle key={p.x_MG} cx={48+p.x_MG*346} cy={30-p.value/3000*120} r="3" fill="#fdba74"/>)}<g fill="#94a3b8" fontSize="10" fontFamily="monospace"><text x="31" y="33">0</text><text x="2" y="153">−3000</text><text x="45" y="172">0</text><text x="212" y="172">0.5</text><text x="389" y="172">1</text><text x="170" y="195">Mole fraction Mg</text><text x="48" y="16">HM_MIX (J/mol)</text></g></svg>
        <button className="demo-download" onClick={download}><Download size={14}/> Download synthetic example</button>
      </section>
    </div>
    <footer className="demo-footer"><span>Interface preview · No backend connected · No API key required</span><a href={`${REPOSITORY_URL}#local-deployment`} target="_blank" rel="noreferrer">Local deployment guide <ArrowRight size={12}/></a></footer>
  </div>;
}
