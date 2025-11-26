import ReactMarkdown from 'react-markdown';


export default function Message({ role, text }) {
return (
<div className={`p-3 rounded-xl max-w-[80%] ${
role === 'user'
? 'bg-purple-600 ml-auto'
: 'bg-gray-700 mr-auto'
}`}>
<ReactMarkdown>{text}</ReactMarkdown>
</div>
);
}