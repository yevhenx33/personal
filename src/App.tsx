import Founder from './components/Founder'
import WritingPaper from './components/WritingPaper'
import { publications } from './publications'
import pdlpBody from './writing/pdlp.html?raw'
import atomicBody from './writing/atomic-derivatives-protocol.html?raw'

const paperBodies = new Map([
  ['/writing/perpetual-demand-lending-pool', pdlpBody],
  ['/writing/atomic-derivatives-protocol', atomicBody],
])

export default function App() {
  const pathname = window.location.pathname

  const paper = publications.find(({ url }) => url === pathname.replace(/\/$/, ''))
  if (paper) {
    return <WritingPaper title={paper.title} body={paperBodies.get(paper.url)} />
  }
  return <Founder />
}
