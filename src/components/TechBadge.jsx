import {
  siReact, siJavascript, siNodedotjs, siExpress, siMongodb, siPython, siCplusplus, siOpenjdk,
  siHtml5, siSass, siGit, siGithub, siPostman, siVercel, siFigma, siMoodle, siSap, siN8n,
  siWordpress, siJsonwebtokens, siJson,
} from 'simple-icons'

// Real brand icons (path + brand colour) from simple-icons. Names with no icon
// in the library (CSS, VS Code, Canva, Blackboard…) get a neat monogram chip instead.
const ICONS = {
  'React': siReact, 'JavaScript': siJavascript, 'Node.js': siNodedotjs, 'Express': siExpress,
  'MongoDB': siMongodb, 'Python': siPython, 'C++': siCplusplus, 'Java': siOpenjdk,
  'HTML5': siHtml5, 'SCSS': siSass, 'Sass': siSass, 'Git': siGit, 'GitHub': siGithub,
  'Postman': siPostman, 'Vercel': siVercel, 'Figma': siFigma, 'Moodle': siMoodle, 'SAP': siSap,
  'n8n': siN8n, 'WordPress': siWordpress, 'JWT': siJsonwebtokens, 'JSON': siJson,
}
const MONOGRAMS = { 'CSS': ['CSS', '#1572B6'], 'VS Code': ['VS', '#0078D4'], 'Canva': ['Ca', '#00A3AD'], 'Blackboard': ['Bb', '#111111'], 'UniTime': ['UT', '#B45309'], 'REST APIs': ['API', '#0F766E'] }

export default function TechBadge({ name }) {
  const icon = ICONS[name]
  const mono = MONOGRAMS[name]
  return (
    <li className="badge">
      {icon ? (
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d={icon.path} fill={`#${icon.hex}`} /></svg>
      ) : mono ? (
        <span className="mono-chip" style={{ background: mono[1] }} aria-hidden="true">{mono[0]}</span>
      ) : null}
      {name}
    </li>
  )
}

export { ICONS, MONOGRAMS }
