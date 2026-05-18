import { motion } from "motion/react";
import { Cpu, Activity, AlertCircle, CheckCircle2, Layout, Database, Terminal, Settings } from "lucide-react";
import { useState, useEffect } from "react";
import { 
  CalculationInputs, 
  CalculationResults, 
  calculateLinkBudget, 
  FIBER_CONSTANTS 
} from "../lib/calculator";

export default function LinkBudgetApp() {
  const [inputs, setInputs] = useState<CalculationInputs>({
    distanceKm: 42.5,
    splicesCount: 8,
    connectorsCount: 4,
  });
  const [results, setResults] = useState<CalculationResults>(calculateLinkBudget({
    distanceKm: 42.5,
    splicesCount: 8,
    connectorsCount: 4,
  }));

  const handleCalculate = () => {
    if (inputs.distanceKm < 0 || inputs.splicesCount < 0 || inputs.connectorsCount < 0) return;
    const res = calculateLinkBudget(inputs);
    setResults(res);
  };

  useEffect(() => {
    handleCalculate();
  }, [inputs]);

  return (
    <div className="geometric-grid h-screen w-full border border-border">
      {/* Header */}
      <header className="col-span-2 bg-surface border-bottom border-border flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <span className="font-bold text-white tracking-tight">utn-ba / optical-link-budget</span>
          <span className="font-mono text-[11px] bg-accent/10 text-accent border border-accent/40 px-2 py-0.5 rounded">
            v2.1.0-stable
          </span>
        </div>
        <div className="text-xs text-text-dim">Calculadora de Presupuesto de Potencia Óptica</div>
      </header>

      {/* Sidebar */}
      <aside className="bg-surface-alt border-r border-border p-6 flex flex-col gap-6 overflow-y-auto">
        <div className="bg-surface border border-border rounded-lg p-5 space-y-4">
          <div className="font-mono text-[11px] text-accent uppercase tracking-[0.2em] border-b border-border pb-2 flex justify-between items-center">
            Configuración <Settings size={12} />
          </div>
          
          <div className="space-y-4">
            <SidebarInput 
              label="Distancia Total (km)" 
              value={inputs.distanceKm} 
              onChange={(val) => setInputs(prev => ({ ...prev, distanceKm: val }))} 
            />
            <SidebarInput 
              label="Número de Empalmes" 
              value={inputs.splicesCount} 
              onChange={(val) => setInputs(prev => ({ ...prev, splicesCount: val }))} 
            />
            <SidebarInput 
              label="Número de Conectores" 
              value={inputs.connectorsCount} 
              onChange={(val) => setInputs(prev => ({ ...prev, connectorsCount: val }))} 
            />
          </div>

          <button 
            onClick={handleCalculate}
            className="w-full bg-accent hover:bg-accent/90 text-black font-bold py-3 rounded text-sm transition-all cursor-pointer mt-4"
          >
            CALCULAR ENLACE
          </button>
        </div>

        <div className="bg-transparent border border-border border-dashed rounded-lg p-5 space-y-4">
          <div className="font-mono text-[11px] text-accent uppercase tracking-[0.2em] border-b border-border pb-2">
            Dependencias
          </div>
          <p className="text-[11px] text-text-dim leading-relaxed font-sans">
            Este módulo utiliza los estándares ITU-T G.652 para fibra monomodo en la ventana de 1310nm.
          </p>
          <div className="flex gap-2">
            <Tag text="ITU-T" />
            <Tag text="G.652" />
            <Tag text="1310nm" />
          </div>
        </div>
      </aside>

      {/* Main View */}
      <main className="bg-bg p-8 overflow-y-auto grid grid-cols-2 gap-6 items-start content-start">
        {/* Standards Card */}
        <section className="bg-surface border border-border rounded-lg p-5">
          <div className="font-mono text-[11px] text-accent uppercase tracking-[0.2em] border-b border-border pb-2 mb-4 flex justify-between items-center">
            Estándares de Referencia <Database size={12} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <StatItem label="Atenuación Fibra" value={`${FIBER_CONSTANTS.FIBER_ATTENUATION_DB_KM} dB/km`} />
            <StatItem label="Pérdida Empalme" value={`${FIBER_CONSTANTS.SPLICE_LOSS_DB} dB`} />
            <StatItem label="Pérdida Conector" value={`${FIBER_CONSTANTS.CONNECTOR_LOSS_DB} dB`} />
            <StatItem label="Sensibilidad Rx" value={`${FIBER_CONSTANTS.RECEIVER_SENSITIVITY_DBM.toFixed(2)} dBm`} />
          </div>
        </section>

        {/* Results Card */}
        <section className="bg-surface border border-border rounded-lg p-5">
          <div className="font-mono text-[11px] text-accent uppercase tracking-[0.2em] border-b border-border pb-2 mb-4 flex justify-between items-center">
            Resultados de Pérdida <Terminal size={12} />
          </div>
          <table className="w-full text-xs font-mono">
            <tbody className="divide-y divide-border">
              <ResultRow label="Pérdida por Distancia" value={`${results.fiberLoss.toFixed(2)} dB`} />
              <ResultRow label="Pérdida por Empalmes" value={`${results.splicesLoss.toFixed(2)} dB`} />
              <ResultRow label="Pérdida por Conectores" value={`${results.connectorsLoss.toFixed(2)} dB`} />
              <tr className="border-t-2 border-accent/20 pt-4">
                <td className="py-4 font-bold text-accent text-base">Pérdida Total del Sistema</td>
                <td className="py-4 text-right text-accent font-bold text-base">{results.totalLoss.toFixed(2)} dB</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Status Display */}
        <div className="col-span-2 flex gap-6 mt-2">
          {/* Status Hero */}
          <motion.div 
            key={results.isViable ? "viable" : "fail"}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 bg-gradient-to-br from-surface to-bg border border-border rounded-lg flex flex-col justify-center items-center py-10 px-8 text-center"
          >
            <div className={`text-5xl mb-4 ${results.isViable ? 'text-success' : 'text-danger'}`}>
              {results.isViable ? <CheckCircle2 size={56} /> : <AlertCircle size={56} />}
            </div>
            <div className={`text-2xl font-bold tracking-tight uppercase ${results.isViable ? 'text-success' : 'text-danger'}`}>
              SISTEMA {results.isViable ? 'OPERATIVO' : 'CRÍTICO'}
            </div>
            <div className="text-xs text-text-dim mt-2 font-mono">
              Potencia de llegada: {results.arrivalPower.toFixed(2)} dBm
            </div>
          </motion.div>

          {/* Margin Analysis */}
          <motion.section 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-[1.5] bg-surface border border-border rounded-lg p-6 flex flex-col gap-4"
          >
            <div className="font-mono text-[10px] text-accent uppercase tracking-[0.2em] flex justify-between items-center">
              Análisis de Margen <span className="opacity-40 whitespace-nowrap overflow-hidden text-ellipsis ml-2 italic">Disponibilidad</span>
            </div>
            
            <div>
              <div className={`text-4xl font-bold font-mono tracking-tighter ${results.isViable ? 'text-success' : 'text-danger'}`}>
                {results.isViable ? '+' : ''}{results.margin.toFixed(2)} <span className="text-lg">dB</span>
              </div>
              <p className="text-xs text-text-dim mt-1">
                {results.isViable 
                  ? 'Margen de seguridad por encima de la sensibilidad mínima.' 
                  : 'Déficit de potencia por debajo de la sensibilidad mínima.'}
              </p>
            </div>

            <div className="mt-4">
              <div className="flex justify-between text-[10px] font-mono mb-1.5 px-0.5">
                <span className="text-text-dim">Nivel de Ruido</span>
                <span className="text-text-dim">Margen de Diseño</span>
              </div>
              <div className="h-1.5 bg-border rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ 
                    width: `${Math.min(Math.max((results.margin + 30) / 40 * 100, 5), 100)}%` 
                  }}
                  className={`h-full ${results.isViable ? 'bg-success' : 'bg-danger'}`}
                />
              </div>
            </div>

            <div className={`mt-auto p-4 rounded-lg text-xs leading-relaxed border ${results.isViable ? 'bg-success/5 border-success/10 text-success' : 'bg-danger/5 border-danger/10 text-danger'}`}>
              {results.isViable 
                ? 'El enlace cumple con los requisitos técnicos para transmisión de alta velocidad. No se requiere amplificación intermedia.'
                : 'ALERTA: El sistema detecta insuficiente potencia en el receptor. Se requiere amplificación EDFA o mejora de empalmes.'}
            </div>
          </motion.section>
        </div>
      </main>

      {/* Footer */}
      <footer className="col-span-2 bg-surface border-t border-border flex items-center justify-between px-6 font-mono text-[10px] text-text-dim">
        <div className="flex-1">STATUS: READY</div>
        <div className="flex-1 text-center whitespace-nowrap overflow-hidden px-4">LOCATION: BUENOS AIRES, ARGENTINA</div>
        <div className="flex-1 text-right">SYSTEM TIME: 14:02:55 UTC</div>
      </footer>
    </div>
  );
}

function SidebarInput({ label, value, onChange }: { label: string, value: number, onChange: (v: number) => void }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[11px] text-text-dim uppercase tracking-wider">{label}</label>
      <input 
        type="number"
        value={value === 0 ? '' : value}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        className="w-full bg-bg border border-border p-2 text-white font-mono text-sm rounded focus:outline-none focus:border-accent transition-colors"
      />
    </div>
  );
}

function Tag({ text }: { text: string }) {
  return (
    <span className="text-[10px] text-text-dim border border-border px-1.5 py-0.5 rounded leading-none italic uppercase">
      {text}
    </span>
  );
}

function StatItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="bg-bg border border-border p-3 rounded">
      <div className="text-[9px] text-text-dim uppercase tracking-wider mb-1">{label}</div>
      <div className="text-xs font-mono text-accent font-bold">{value}</div>
    </div>
  );
}

function ResultRow({ label, value }: { label: string, value: string }) {
  return (
    <tr className="border-b border-border last:border-b-0">
      <td className="py-2 text-text-dim">{label}</td>
      <td className="py-2 text-right text-text">{value}</td>
    </tr>
  );
}
