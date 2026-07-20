import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [language, setLanguage] = useState('');
  const [status, setStatus] = useState('empty'); 
  const [repo, setRepo] = useState(null);

  const fetchRepository = async (selectedLanguage) => {
    setStatus('loading'); // Включаем экран загрузки

    try {
      const response = await fetch(
        `https://api.github.com/search/repositories?q=language:${selectedLanguage}&sort=stars&order=desc`
      );
      
      if (!response.ok) {
        throw new Error('Ошибка сети');
      }

      const data = await response.json();
      const repos = data.items;
      
      const randomIndex = Math.floor(Math.random() * repos.length);
      
      setRepo(repos[randomIndex]); 
      setStatus('success');       
    } catch (error) {
      console.error('Ошибка:', error);
      setStatus('error');          
    }
  };

  useEffect(() => {
    if (language === '') {
      return; 
    }
    
    fetchRepository(language);

  }, [language]); 


  const handleLanguageChange = (e) => {
    setLanguage(e.target.value); 
  };

  const handleRetry = () => {
    fetchRepository(language);
  };

  return (
    <div className="flex justify-center m-auto mt-8 flex-col  bg-gray-100 p-4 gap-4 w-150  rounded-lg shadow-md">
      <h2 className="text-xl font-bold text-center">GitHub Repository Finder</h2>
      
      <select value={language} onChange={handleLanguageChange} className="p-2  text-center">
        <option value="" disabled>Select a Language</option>
        <option value="javascript">JavaScript</option>
        <option value="python">Python</option>
        <option value="cpp">C++</option>
        <option value="html">HTML</option>
      </select>

      <div className="states-container">
        {status === 'empty' && (
          <div className="state-box">
            <p>Please select a language</p>
          </div>
        )}

        {status === 'loading' && (
          <div className="state-box">
            <p>Loading, please wait..</p>
          </div>
        )}

        {status === 'error' && (
          <div className="state-box error-box">
            <p>Error fetching repositories</p>
            <button onClick={handleRetry} className="retry-btn">Click to retry</button>
          </div>
        )}

        {status === 'success' && repo && (
          <div className=" p-4 bg-white rounded-lg shadow-md">
            <h3 className=" font-semibold text-blue-600 text-center mb-8">{repo.full_name}</h3>
            <p className="text-gray-700 mb-4">{repo.description || 'Описание отсутствует.'}</p>
            <div className="repo-stats flex justify-between text-sm text-gray-600 mb-4">
              <span>⭐ {repo.stargazers_count}</span>
              <span>🍴 {repo.forks_count}</span>
              <span>🐛 {repo.open_issues_count} issues</span>
            </div>
            <button onClick={handleRetry} className="refresh-btn bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
              Fetch another
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;