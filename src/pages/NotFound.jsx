import React from 'react';
import { Link } from 'react-router-dom';
import { PixelButton } from '../components/ui/PixelButton';
import { Map } from 'lucide-react';
import './NotFound.css';

export const NotFound = () => {
  return (
    <div className="notfound-page container retro-grid-bg">
      <div className="notfound-box font-code">
        <pre className="notfound-ascii">
{`╔══════════════════════════════════════╗
║                                      ║
║         404 QUEST NOT FOUND          ║
║                                      ║
║    The dungeon you seek doesn't      ║
║    exist... yet.                     ║
║                                      ║
╚══════════════════════════════════════╝`}
        </pre>

        <p className="notfound-sub font-pixel text-gold">YOU HAVE WANDERED INTO THE UNKNOWN VOID</p>

        <Link to="/quests">
          <PixelButton variant="gold" size="lg" icon={<Map size={20} />}>
            [ RETURN TO MAP ]
          </PixelButton>
        </Link>
      </div>
    </div>
  );
};
