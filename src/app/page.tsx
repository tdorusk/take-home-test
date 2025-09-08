'use client';

import { useState } from 'react';

type DominoCard = [number, number];

export default function Home() {
  const defaultData: DominoCard[] = [[6, 1], [4, 3], [5, 1], [3, 4], [1, 1], [3, 4], [1, 2]];
  
  const [dominoes, setDominoes] = useState<DominoCard[]>(defaultData);
  const [inputNumber, setInputNumber] = useState<string>('');

  const doubleNumbers = dominoes.filter(([a, b]) => a === b).length;

  const sortAscending = () => {
    const sorted = [...dominoes].sort(([a, b], [c, d]) => (a + b) - (c + d));
    setDominoes(sorted);
  };

  const sortDescending = () => {
    const sorted = [...dominoes].sort(([a, b], [c, d]) => (c + d) - (a + b));
    setDominoes(sorted);
  };


  const flipCards = () => {
    const flipped = dominoes.map<DominoCard>(([a, b]) => [b, a]);
    setDominoes(flipped);
  };

  const removeDuplicates = () => {
    const unique = dominoes.filter((domino, index, arr) => {
      return arr.findIndex(([a, b]) => 
        (a === domino[0] && b === domino[1]) || 
        (a === domino[1] && b === domino[0])
      ) === index;
    });
    setDominoes(unique);
  };

  const removeByTotal = () => {
    const targetTotal = parseInt(inputNumber);
    if (isNaN(targetTotal)) return;
    
    const filtered = dominoes.filter(([a, b]) => (a + b) !== targetTotal);
    setDominoes(filtered);
    setInputNumber('');
  };


  const resetData = () => {
    setDominoes(defaultData);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Dominoes</h1>
        
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-3">Source</h2>
          <div className="bg-gray-100 p-4 rounded border font-mono text-gray-800">
            {JSON.stringify(dominoes)}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-3">Double Numbers</h2>
          <div className="bg-gray-100 p-4 rounded border text-2xl font-bold text-gray-800">
            {doubleNumbers}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <div className="flex flex-wrap gap-4 justify-center">
            {dominoes.map((domino, index) => (
              <div key={index} className="bg-white border-2 border-gray-300 rounded-lg p-4 shadow-sm">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 border border-gray-400 rounded flex items-center justify-center text-xl text-gray-800 font-bold mb-1">
                    {domino[0]}
                  </div>
                  <div className="w-4 h-1 bg-gray-400 mb-1"></div>
                  <div className="w-12 h-12 border border-gray-400 rounded flex items-center justify-center text-xl text-gray-800 font-bold">
                    {domino[1]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <div className="flex flex-wrap gap-3 justify-center mb-4">
            <button
              onClick={sortAscending}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
            >
              Sort (ASC)
            </button>
            <button
              onClick={sortDescending}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
            >
              Sort (DESC)
            </button>
            <button
              onClick={flipCards}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
            >
              Flip
            </button>
            <button
              onClick={removeDuplicates}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
            >
              Remove Dup
            </button>
            <button
              onClick={resetData}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
            >
              Reset
            </button>
          </div>

          <div className="flex gap-2 justify-center items-center text-gray-800">
            <input
              type="number"
              value={inputNumber}
              onChange={(e) => setInputNumber(e.target.value)}
              placeholder="Input Number"
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={removeByTotal}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
