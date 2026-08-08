import React, { useState } from 'react';
import { PixelButton } from '../ui/PixelButton';
import { Play, Send, RotateCcw } from 'lucide-react';
import './CodeEditor.css';

export const CodeEditor = ({ code, setCode, onRun, onSubmit, isRunning }) => {
  const lineCount = code.split('\n').length;
  const lineNumbers = Array.from({ length: Math.max(lineCount, 15) }, (_, i) => i + 1);

  const handleKeyDown = (e) => {
    // Handle Tab key insertion
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newCode = code.substring(0, start) + "    " + code.substring(end);
      setCode(newCode);
      setTimeout(() => {
        e.target.selectionStart = e.target.selectionEnd = start + 4;
      }, 0);
    }
  };

  return (
    <div className="code-editor-panel">
      <div className="editor-toolbar">
        <div className="toolbar-left">
          <span className="file-name">Main.java</span>
          <span className="lang-tag">JAVA 17</span>
        </div>
        <div className="toolbar-actions">
          <button
            className="editor-btn-reset"
            onClick={onRun}
            title="Reset starter code"
          >
            <RotateCcw size={14} /> RESET
          </button>
        </div>
      </div>

      <div className="editor-body">
        <div className="line-numbers">
          {lineNumbers.map((num) => (
            <span key={num} className="line-num">{num}</span>
          ))}
        </div>
        <textarea
          className="code-textarea"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck="false"
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
        />
      </div>

      <div className="editor-footer">
        <PixelButton
          variant="dark"
          size="md"
          onClick={onRun}
          disabled={isRunning}
          icon={<Play size={16} />}
        >
          RUN CODE
        </PixelButton>

        <PixelButton
          variant="gold"
          size="md"
          onClick={onSubmit}
          disabled={isRunning}
          icon={<Send size={16} />}
        >
          SUBMIT CODE
        </PixelButton>
      </div>
    </div>
  );
};
