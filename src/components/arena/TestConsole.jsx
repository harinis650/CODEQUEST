import React, { useState } from 'react';
import { Check, X, Terminal, CheckCircle } from 'lucide-react';
import './TestConsole.css';

export const TestConsole = ({ validationResult, isRunning }) => {
  const [activeTab, setActiveTab] = useState('testcases'); // 'testcases' | 'output'

  const { testResults = [], output = '', passed = false, syntaxError } = validationResult || {};

  return (
    <div className="test-console-panel">
      <div className="console-tabs">
        <button
          className={`console-tab ${activeTab === 'testcases' ? 'active' : ''}`}
          onClick={() => setActiveTab('testcases')}
        >
          <CheckCircle size={14} /> TEST CASES ({testResults.filter(t => t.passed).length}/{testResults.length})
        </button>
        <button
          className={`console-tab ${activeTab === 'output' ? 'active' : ''}`}
          onClick={() => setActiveTab('output')}
        >
          <Terminal size={14} /> CONSOLE OUTPUT
        </button>
      </div>

      <div className="console-body">
        {isRunning ? (
          <div className="console-loading font-code">
            <span className="blink">Executing Java Program...</span>
            <p>[████████████░░░░░░] 65%</p>
          </div>
        ) : activeTab === 'testcases' ? (
          <div className="testcases-list">
            {testResults.length === 0 ? (
              <p className="console-placeholder font-code">
                Press [ RUN CODE ] or [ SUBMIT CODE ] to execute tests against your Java program.
              </p>
            ) : (
              testResults.map((tc, index) => (
                <div
                  key={tc.id || index}
                  className={`testcase-item ${tc.passed ? 'tc-pass' : 'tc-fail'}`}
                >
                  <div className="tc-header">
                    <span className="tc-icon">
                      {tc.passed ? <Check size={16} /> : <X size={16} />}
                    </span>
                    <span className="tc-title">
                      TEST {index + 1 < 10 ? `0${index + 1}` : index + 1}: {tc.description}
                    </span>
                    <span className="tc-status">{tc.passed ? 'PASSED' : 'FAILED'}</span>
                  </div>
                  {tc.error && (
                    <div className="tc-error font-code">
                      {tc.error}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="output-terminal font-code">
            {syntaxError && <div className="output-err">{syntaxError}</div>}
            <pre className="output-text">{output || "(No console output)"}</pre>
          </div>
        )}
      </div>
    </div>
  );
};
