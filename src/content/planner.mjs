// Planejador de obra: opções exibidas e parâmetros da estimativa.
// A estimativa é só para planejamento inicial; o prazo real sai da visita técnica.

export const planner = {
  types: [
    { id: 'nova', label: 'Loja nova', hint: 'Construção do zero', icon: 'crane', factor: 1.7, approvals: [3, 6] },
    { id: 'completa', label: 'Reforma completa', hint: 'Salão, instalações e acabamentos', icon: 'hammer', factor: 1, approvals: [1, 3] },
    { id: 'parcial', label: 'Modernização', hint: 'Layout, piso, forro e iluminação', icon: 'layers', factor: 0.55, approvals: [1, 2] },
    { id: 'ampliacao', label: 'Ampliação', hint: 'Mais área ou mezanino', icon: 'beam', factor: 1.15, approvals: [2, 5] },
    { id: 'adequacao', label: 'Adequação', hint: 'Incêndio, AVCB e acessibilidade', icon: 'shield', factor: 0.5, approvals: [1, 3] },
  ],
  businesses: [
    { id: 'supermercado', label: 'Supermercado ou atacarejo', extra: 0.05 },
    { id: 'rua', label: 'Loja de rua', extra: 0 },
    { id: 'shopping', label: 'Loja em shopping', extra: 0.05, approvalsExtra: 1 },
    { id: 'galpao', label: 'Galpão ou CD', extra: 0.05 },
    { id: 'alimentacao', label: 'Restaurante ou padaria', extra: 0.06 },
  ],
  disciplines: [
    { id: 'demolicao', label: 'Demolição e remoções', weight: 0.06, order: 0 },
    { id: 'civil', label: 'Alvenaria e drywall', weight: 0.12, order: 1 },
    { id: 'estrutura', label: 'Estrutura metálica', weight: 0.14, order: 1 },
    { id: 'eletrica', label: 'Elétrica e iluminação', weight: 0.1, order: 2 },
    { id: 'hidraulica', label: 'Hidráulica e esgoto', weight: 0.07, order: 2 },
    { id: 'clima', label: 'Climatização e exaustão', weight: 0.07, order: 2 },
    { id: 'incendio', label: 'Incêndio (sprinklers, hidrantes)', weight: 0.08, order: 2, approvalsExtra: 1 },
    { id: 'piso', label: 'Piso', weight: 0.08, order: 3 },
    { id: 'forro', label: 'Forro e pintura', weight: 0.07, order: 3 },
    { id: 'fachada', label: 'Fachada e cobertura', weight: 0.08, order: 3 },
  ],
  defaults: { type: 'completa', business: 'supermercado', area: 1200, open: true, disciplines: ['civil', 'eletrica', 'piso', 'forro'] },
  area: { min: 50, max: 10000 },
};
