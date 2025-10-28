
import React from 'react';

const Loader: React.FC = () => {
  const messages = [
    "Warming up the AI's creativity...",
    "Teaching pixels new tricks...",
    "Consulting the digital muse...",
    "This might take a moment...",
    "Generating your masterpiece...",
  ];
  const [message, setMessage] = React.useState(messages[0]);

  React.useEffect(() => {
    const intervalId = setInterval(() => {
      setMessage(messages[Math.floor(Math.random() * messages.length)]);
    }, 2500);

    return () => clearInterval(intervalId);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center p-4">
       <div className="w-8 h-8 border-4 border-t-indigo-500 border-gray-600 rounded-full animate-spin mb-4"></div>
      <p className="text-indigo-300 font-medium">{message}</p>
    </div>
  );
};

export default Loader;
