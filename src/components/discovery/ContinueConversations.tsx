import React from 'react';
import { Laptop, Headphones, Smartphone, ArrowRight, Clock, MessageSquare } from 'lucide-react';

interface ContinueConversationsProps {
  onSelectQuery: (query: string) => void;
  className?: string;
}

export const ContinueConversations: React.FC<ContinueConversationsProps> = ({
  onSelectQuery,
  className = ''
}) => {
  const previousConversations = [
    {
      id: 'conv-1',
      title: 'Laptop for data science student under 80k',
      query: 'laptop for data science student under 80000',
      time: '2 hours ago',
      icon: <Laptop className="w-4 h-4 text-purple-600" />,
      tag: 'Electronics'
    },
    {
      id: 'conv-2',
      title: 'Noise cancelling headphones for travel',
      query: 'noise cancelling headphones for travel',
      time: 'Yesterday',
      icon: <Headphones className="w-4 h-4 text-indigo-600" />,
      tag: 'Audio'
    },
    {
      id: 'conv-3',
      title: 'Phone for my mom under 25k',
      query: 'smartphone with good camera under 25000',
      time: '3 days ago',
      icon: <Smartphone className="w-4 h-4 text-violet-600" />,
      tag: 'Smartphones'
    }
  ];

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-purple-600" />
          <span>Continue your conversations</span>
        </h2>
        <span className="text-xs text-slate-400 font-medium">Recent chats</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {previousConversations.map(item => (
          <div
            key={item.id}
            onClick={() => onSelectQuery(item.query)}
            className="clean-card p-4 flex flex-col justify-between cursor-pointer group hover:border-purple-200"
          >
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <div className="w-8 h-8 rounded-xl bg-purple-50 flex items-center justify-center group-hover:scale-105 transition-transform">
                  {item.icon}
                </div>
                <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-300" />
                  <span>{item.time}</span>
                </span>
              </div>

              <h3 className="text-xs sm:text-sm font-semibold text-slate-800 group-hover:text-purple-600 transition-colors line-clamp-2 leading-snug">
                {item.title}
              </h3>
            </div>

            <div className="flex items-center justify-between pt-3 mt-2 border-t border-slate-100/80">
              <span className="text-[10px] font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md">
                {item.tag}
              </span>
              <div className="flex items-center gap-1 text-xs font-semibold text-slate-400 group-hover:text-purple-600 group-hover:translate-x-0.5 transition-all">
                <span>Resume</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
