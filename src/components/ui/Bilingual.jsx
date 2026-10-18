export default function Bilingual({ text, as: Tag = 'span', className = '', ...props }) {
  if (!text) return null;
  const content = typeof text === 'string' ? text : text.en || '';

  return (
    <Tag className={className} {...props}>
      {content}
    </Tag>
  );
}
