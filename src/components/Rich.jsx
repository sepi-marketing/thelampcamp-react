import React from 'react';

// Renders copy with the tiny markup used in content.js: **bold**, __italic__, \n = <br>.
export default function Rich({ text, as: Tag = React.Fragment, ...rest }) {
  const lines = String(text).split('\n');
  const out = lines.map((line, li) => (
    <React.Fragment key={li}>
      {li > 0 && <br />}
      {line.split(/(\*\*[^*]+\*\*|__[^_]+__)/g).filter(Boolean).map((part, i) => {
        if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.startsWith('__')) return <em key={i}>{part.slice(2, -2)}</em>;
        return <React.Fragment key={i}>{part}</React.Fragment>;
      })}
    </React.Fragment>
  ));
  return Tag === React.Fragment ? <>{out}</> : <Tag {...rest}>{out}</Tag>;
}

// Plain-text version (for alt text, aria labels).
export const plain = (text) => String(text).replace(/\*\*|__/g, '').replace(/\s*\n\s*/g, ' ');
