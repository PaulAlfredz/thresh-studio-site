import './shoz.css';
import { shozHtml } from '../content/shoz';

// The Shoz case study brings its own layout, so it is one ready-made block.
// Every class in it starts with "sz-"; the rest are the site's own.
export default function ShozCase() {
  return <div dangerouslySetInnerHTML={{ __html: shozHtml }} />;
}
