import React, { useState } from 'react';
import emojiList from './emojiList';
import './App.css';

function EmojiSearch() {
  const [search, setSearch] = useState('');

  const filteredEmojis = emojiList.filter((emoji) =>
    emoji.keywords.toLowerCase().includes(search.toLowerCase())
  );

  const copyToClipboard = (emojiChar) => {
    navigator.clipboard.writeText(emojiChar);
    alert(`Copied: ${emojiChar}`);
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search emoji..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />
      <div className="emoji-list">
        {filteredEmojis.map((emoji, index) => (
          <div
            key={index}
            className="emoji-item"
            onClick={() => copyToClipboard(emoji.char)}
          >
            {emoji.char}
          </div>
        ))}
      </div>
    </div>
  );
}

export default EmojiSearch;
