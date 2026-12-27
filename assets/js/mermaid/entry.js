import mermaid from '@mermaid-js/mermaid-base';
import { flowchart } from '@mermaid-js/diagram-flowchart';
import { sequence } from '@mermaid-js/diagram-sequence';
const ready = mermaid.registerPlugins([flowchart, sequence]);
window.mermaid = { initialize: c => mermaid.initialize(c), render: (id, s) => ready.then(() => mermaid.render(id, s)) };
