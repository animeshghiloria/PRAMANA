'use client';

import { useState } from 'react';

interface LessonType {
  id: number;
  title: string;
  content: string;
  category: string;
}

export default function KnowledgeHub() {
  const [openPanel, setOpenPanel] = useState<number | null>(1);

  const togglePanel = (id: number) => {
    setOpenPanel(openPanel === id ? null : id);
  };

  // Mock data for educational content
  const lessons: LessonType[] = [
    {
      id: 1,
      title: 'Understanding Confirmation Bias',
      content: 'Confirmation bias is the tendency to search for, interpret, favor, and recall information in a way that confirms one\'s preexisting beliefs. This bias affects how we perceive news and can lead us to accept misinformation that aligns with our worldview. To combat this, actively seek out diverse sources and perspectives, especially those that challenge your existing beliefs.',
      category: 'Cognitive Biases'
    },
    {
      id: 2,
      title: 'Identifying Clickbait Headlines',
      content: 'Clickbait headlines use sensationalist language, excessive punctuation, and emotional triggers to generate clicks. They often make promises the article doesn\'t fulfill or exaggerate findings. Look for phrases like "You won\'t believe," "Shocking," or headlines that seem too dramatic. A legitimate headline should accurately summarize the content without resorting to manipulation tactics.',
      category: 'Media Literacy'
    },
    {
      id: 3,
      title: 'Evaluating Source Credibility',
      content: 'Not all sources are equally reliable. Evaluate credibility by checking: the author\'s expertise, the publication\'s reputation, transparency about funding, citation of primary sources, and peer review processes. Be wary of sources that lack these elements or have a history of publishing inaccurate information. Established news organizations, academic journals, and government agencies typically maintain higher standards of accuracy.',
      category: 'Research Skills'
    },
    {
      id: 4,
      title: 'Spotting Manipulated Images',
      content: 'Digitally altered images are increasingly common in misinformation. Look for signs of manipulation: unnatural shadows, lighting inconsistencies, blurry areas, and distorted proportions. Reverse image search tools can help find the original version of an image. Remember that even real images can be used out of context to support false narratives.',
      category: 'Visual Literacy'
    },
    {
      id: 5,
      title: 'Understanding Statistical Misrepresentation',
      content: 'Statistics can be manipulated to support false narratives. Watch for: cherry-picked data, misleading graphs (truncated axes, improper scaling), correlation presented as causation, and percentages without context. Always ask: What\'s the sample size? Who conducted the research? What\'s being measured exactly? What\'s the margin of error? Legitimate reporting includes these details.',
      category: 'Data Literacy'
    },
    {
      id: 6,
      title: 'Recognizing Emotional Manipulation',
      content: 'Misinformation often exploits emotional reactions to bypass critical thinking. Content designed to provoke strong emotions like fear, outrage, or vindication deserves extra scrutiny. Before sharing emotionally charged content, take a moment to verify the claims. Ask yourself if the emotional response is clouding your judgment about the accuracy of the information.',
      category: 'Psychological Awareness'
    }
  ];

  // Group lessons by category
  const lessonsByCategory: Record<string, LessonType[]> = {};
  lessons.forEach(lesson => {
    if (!lessonsByCategory[lesson.category]) {
      lessonsByCategory[lesson.category] = [];
    }
    lessonsByCategory[lesson.category].push(lesson);
  });

  return (
    <div className="bg-white dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            Knowledge Hub
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-300 sm:mt-4">
            Learn how to identify and combat misinformation in the digital age
          </p>
        </div>

        {/* Education Panel */}
        <div id="education_panel" className="mt-12 space-y-6">
          {Object.entries(lessonsByCategory).map(([category, categoryLessons], categoryIndex) => (
            <div key={categoryIndex} className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg">
              <div className="px-4 py-5 sm:px-6">
                <h2 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">{category}</h2>
                <p className="mt-1 max-w-2xl text-sm text-gray-500 dark:text-gray-400">
                  Essential skills for navigating information in this category
                </p>
              </div>
              <div className="border-t border-gray-200 dark:border-gray-700">
                <dl>
                  {categoryLessons.map((lesson) => (
                    <div key={lesson.id} className="border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                      <button
                        onClick={() => togglePanel(lesson.id)}
                        className="w-full text-left px-4 py-5 sm:px-6 focus:outline-none focus:bg-gray-50 dark:focus:bg-gray-700 transition duration-150 ease-in-out"
                      >
                        <div className="flex justify-between items-center">
                          <dt className="text-sm font-medium text-gray-900 dark:text-white">{lesson.title}</dt>
                          <div className="ml-2 flex-shrink-0">
                            <svg
                              className={`h-5 w-5 text-gray-400 transform ${openPanel === lesson.id ? 'rotate-180' : ''} transition-transform duration-200`}
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </div>
                      </button>
                      {openPanel === lesson.id && (
                        <dd className="px-4 py-5 sm:px-6 bg-gray-50 dark:bg-gray-700">
                          <p className="text-sm text-gray-600 dark:text-gray-300">{lesson.content}</p>
                        </dd>
                      )}
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Resources */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">Additional Resources</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Fact-Checking Websites</h3>
                <div className="mt-5 space-y-4">
                  <a href="https://www.factcheck.org/" target="_blank" rel="noopener noreferrer" className="block text-indigo-600 dark:text-indigo-400 hover:underline">FactCheck.org</a>
                  <a href="https://www.politifact.com/" target="_blank" rel="noopener noreferrer" className="block text-indigo-600 dark:text-indigo-400 hover:underline">PolitiFact</a>
                  <a href="https://www.snopes.com/" target="_blank" rel="noopener noreferrer" className="block text-indigo-600 dark:text-indigo-400 hover:underline">Snopes</a>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Educational Courses</h3>
                <div className="mt-5 space-y-4">
                  <a href="https://www.coursera.org/learn/media-literacy" target="_blank" rel="noopener noreferrer" className="block text-indigo-600 dark:text-indigo-400 hover:underline">Media Literacy (Coursera)</a>
                  <a href="https://www.edx.org/course/journalism-for-social-change" target="_blank" rel="noopener noreferrer" className="block text-indigo-600 dark:text-indigo-400 hover:underline">Journalism for Social Change (edX)</a>
                  <a href="https://www.khanacademy.org/computing/computer-programming/statistics-probability" target="_blank" rel="noopener noreferrer" className="block text-indigo-600 dark:text-indigo-400 hover:underline">Statistics & Probability (Khan Academy)</a>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Research Tools</h3>
                <div className="mt-5 space-y-4">
                  <a href="https://scholar.google.com/" target="_blank" rel="noopener noreferrer" className="block text-indigo-600 dark:text-indigo-400 hover:underline">Google Scholar</a>
                  <a href="https://images.google.com/" target="_blank" rel="noopener noreferrer" className="block text-indigo-600 dark:text-indigo-400 hover:underline">Google Reverse Image Search</a>
                  <a href="https://archive.org/web/" target="_blank" rel="noopener noreferrer" className="block text-indigo-600 dark:text-indigo-400 hover:underline">Internet Archive Wayback Machine</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}