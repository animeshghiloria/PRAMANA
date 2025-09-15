'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Results() {
  const router = useRouter();
  const [results, setResults] = useState({
    credibility_score: 45,
    reason_tags: [
      'Misleading Headlines',
      'Outdated Information',
      'Missing Context',
      'Unverified Claims'
    ],
    explanation: 'The content contains several misleading claims. The headline exaggerates the findings of the study, and key contextual information is missing. The data cited is from 2018 but presented as current. Several claims lack proper citation to credible sources.',
    sources: [
      {
        title: 'World Health Organization Report (2023)',
        url: 'https://www.who.int/publications/i/item/WHO-2019-nCoV-Sci-Brief-Natural-immunity-2023.1',
        description: 'Official WHO guidance on the topic with updated information'
      },
      {
        title: 'CDC Research Study (2022)',
        url: 'https://www.cdc.gov/coronavirus/2019-ncov/science/science-briefs/index.html',
        description: 'Comprehensive analysis with peer-reviewed data'
      },
      {
        title: 'Academic Journal Publication',
        url: 'https://www.nature.com/articles/s41591-021-01630-0',
        description: 'Peer-reviewed research with contrary findings'
      }
    ],
    lessons: [
      'Always check publication dates on health information',
      'Look for multiple sources before sharing news',
      'Be wary of headlines that make absolute claims',
      'Check if context or limitations are mentioned'
    ]
  });

  // Loading state simulation
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get result from localStorage
    const storedResult = localStorage.getItem('verificationResult');
    
    if (storedResult) {
      try {
        const parsedResult = JSON.parse(storedResult);
        setResults(parsedResult);
      } catch (err) {
        console.error('Error parsing verification result:', err);
      }
    }
    
    // Simulate API loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            Verification Results
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-300 sm:mt-4">
            Our AI has analyzed your content and provided the following assessment
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Credibility Score */}
          <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Credibility Score</h3>
              <div className="mt-5 flex justify-center">
                <div id="credibility_score" className="relative inline-flex">
                  <div className="w-36 h-36 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700">
                    <div 
                      className={`h-full ${results.credibility_score < 50 ? 'bg-red-500' : results.credibility_score < 80 ? 'bg-yellow-500' : 'bg-green-500'}`}
                      style={{ width: `${results.credibility_score}%` }}
                    ></div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">{results.credibility_score}%</span>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-sm text-gray-500 dark:text-gray-400 text-center">
                {results.credibility_score < 50 ? 'Low credibility - exercise caution' : 
                 results.credibility_score < 80 ? 'Moderate credibility - verify key claims' : 
                 'High credibility - generally reliable'}
              </p>
            </div>
          </div>

          {/* Detected Issues */}
          <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Detected Issues</h3>
              <div className="mt-5">
                <div id="reason_tags" className="flex flex-wrap gap-2">
                  {results.reason_tags.map((tag, index) => (
                    <span 
                      key={index} 
                      className="inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Educational Lessons */}
          <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">How to Improve</h3>
              <div className="mt-5">
                <ul id="edu_lessons" className="list-disc pl-5 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  {results.lessons.map((lesson, index) => (
                    <li key={index}>{lesson}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Explanation Box */}
        <div className="mt-10">
          <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Why This May Be Misleading</h3>
              <div className="mt-5">
                <div id="explanation_box" className="prose dark:prose-invert max-w-none text-gray-500 dark:text-gray-400">
                  <p>{results.explanation}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trusted Sources */}
        <div className="mt-10">
          <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Trusted Sources</h3>
              <div className="mt-5">
                <div id="sources_list" className="space-y-4">
                  {results.sources.map((source, index) => (
                    <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-md p-4">
                      <h4 className="text-md font-medium text-indigo-600 dark:text-indigo-400">{source.title}</h4>
                      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{source.description}</p>
                      <a 
                        href={source.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                      >
                        View Source
                        <svg className="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                          <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-10 flex justify-center space-x-4">
          <Link
            href="/"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Check Another
          </Link>
          <Link
            href="/knowledge-hub"
            className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md shadow-sm text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Learn More
          </Link>
        </div>
      </div>
    </div>
  );
}